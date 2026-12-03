"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";

const PORTAL_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 18.0 - uTime * 4.5) * exp(-dist * 3.8);
    float bump = exp(-dist * 5.0) * 0.24;

    float elevation = (ripple * 0.08 + bump) * uHover;
    pos.z += elevation;
    vWave = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const PORTAL_FRAGMENT_SHADER = `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    // Corte sutil no topo (12%) para esconder avisos de debug em capturas de dev
    vec2 uv = vec2(vUv.x, vUv.y * 0.88);
    float dist = distance(vUv, uMouse);

    // Distorção líquida suave + leve aberração cromática na onda
    vec2 dir = normalize(vUv - uMouse + 0.0001);
    float warp = vWave * 0.16 * uHover;
    vec2 displacedUv = uv + dir * warp;

    float chroma = abs(vWave) * 0.032 * uHover;
    float r = texture2D(uTexture, displacedUv + vec2(chroma, 0.0)).r;
    float g = texture2D(uTexture, displacedUv).g;
    float b = texture2D(uTexture, displacedUv - vec2(chroma, 0.0)).b;
    vec3 color = vec3(r, g, b);

    // Penumbra fora da área do cursor + luz dourada especular no foco
    float spotlight = exp(-dist * 2.8);
    float dim = mix(0.68, 1.08, mix(0.55, spotlight, uHover));
    color *= dim;
    color += vec3(0.86, 0.72, 0.46) * spotlight * uHover * 0.22;

    // Vinheta escura nas bordas
    float vig = smoothstep(0.92, 0.28, distance(vUv, vec2(0.5)));
    color *= mix(0.55, 1.0, vig);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const scenes = [
  { id: "fortaleza", label: "Campo e fortaleza", src: "/assets/game/02-campo-e-fortaleza.jpg" },
  { id: "dunas", label: "Dunas", src: "/assets/game/01-dunas.jpg" },
  { id: "vale", label: "Vale e rio", src: "/assets/game/09-vale-e-rio.jpg" },
  { id: "altar", label: "Altar subterrâneo", src: "/assets/game/10-altar-subterraneo.jpg" },
];

const sceneUrls = scenes.map((s) => assetPath(s.src));

interface PortalMeshProps {
  activeIndex: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number; hovered: boolean }>;
}

function PortalMesh({ activeIndex, pointerRef }: PortalMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Pré-carrega as 4 texturas juntas para troca instantânea na GPU sem flicker
  const textures = useLoader(THREE.TextureLoader, sceneUrls);

  useEffect(() => {
    for (const tex of textures) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
    }
  }, [textures]);

  const initialUniforms = useMemo(
    () => ({
      uTexture: { value: textures[0] },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const tex = textures[activeIndex] ?? textures[0];
    if (materialRef.current && tex) {
      materialRef.current.uniforms.uTexture.value = tex;
    }
  }, [activeIndex, textures]);

  useFrame((_, rawDelta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const delta = Math.min(rawDelta, 0.05);
    mat.uniforms.uTime.value += delta;

    const targetHover = pointerRef.current.hovered ? 1 : 0;
    mat.uniforms.uHover.value = THREE.MathUtils.lerp(
      mat.uniforms.uHover.value,
      targetHover,
      delta * 5.5
    );

    mat.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.x,
      pointerRef.current.x,
      delta * 8
    );
    mat.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.y,
      pointerRef.current.y,
      delta * 8
    );

    if (meshRef.current) {
      const hoverVal = mat.uniforms.uHover.value as number;
      const mouseVec = mat.uniforms.uMouse.value as THREE.Vector2;
      const tiltY = (mouseVec.x - 0.5) * 0.16 * hoverVal;
      const tiltX = -(mouseVec.y - 0.5) * 0.12 * hoverVal;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        tiltY,
        delta * 6
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        tiltX,
        delta * 6
      );
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[6.4, 3.6, 56, 56]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={initialUniforms}
        vertexShader={PORTAL_VERTEX_SHADER}
        fragmentShader={PORTAL_FRAGMENT_SHADER}
      />
    </mesh>
  );
}

export function WorldPortal3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5, hovered: false });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: 1 - (event.clientY - rect.top) / rect.height,
      hovered: true,
    };
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {scenes.map((scene, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "min-h-[44px] cursor-pointer rounded-[var(--radius-md)] border px-4 py-2 text-[length:var(--text-sm)] font-semibold transition-[border-color,background-color,color] duration-[150ms]",
                selected
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--text-on-gold)]"
                  : "border-[var(--border-ornate)] bg-[var(--bg-section)] text-[var(--text-muted)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]"
              )}
            >
              {scene.label}
            </button>
          );
        })}
      </div>

      <div
        onPointerMove={handleMove}
        onPointerLeave={() => {
          pointerRef.current = { x: 0.5, y: 0.5, hovered: false };
        }}
        className="relative aspect-video w-full cursor-crosshair overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)]"
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 4.65], fov: 44 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#090A09"]} />
          <Suspense fallback={null}>
            <PortalMesh activeIndex={activeIndex} pointerRef={pointerRef} />
          </Suspense>
        </Canvas>

        <div className="pointer-events-none absolute bottom-4 left-4 rounded-[var(--radius-sm)] border border-[var(--border-ornate)] bg-[var(--bg-void)]/80 px-3 py-1.5 text-[length:var(--text-sm)] text-[var(--text-primary)] backdrop-blur-sm">
          Passe o mouse sobre a imagem para deformar a malha 3D em GLSL
        </div>
      </div>
    </div>
  );
}
