"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

const FOG_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FOG_FRAGMENT_SHADER = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.16;

    // Domain warping de 2 camadas para névoa sombria orgânica
    vec2 q = vec2(
      fbm(p * 2.1 + vec2(0.0, -t * 1.1)),
      fbm(p * 2.1 + vec2(5.2, 1.3 - t * 0.75))
    );
    vec2 r = vec2(
      fbm(p * 2.4 + 3.2 * q + vec2(1.7, 9.2 + t * 0.5)),
      fbm(p * 2.4 + 3.2 * q + vec2(8.3, 2.8 - t * 0.6))
    );
    float f = fbm(p * 2.2 + 2.6 * r);

    // Paleta FebTith: preto abissal, oliva carvão, bronze e ouro incandescente
    vec3 colVoid = vec3(0.035, 0.039, 0.035);
    vec3 colMist = vec3(0.11, 0.105, 0.082);
    vec3 colBronze = vec3(0.58, 0.42, 0.21);
    vec3 colGold = vec3(0.88, 0.73, 0.45);

    vec3 col = mix(colVoid, colMist, smoothstep(0.18, 0.72, f));

    // Veios quentes de brasa surgindo das profundezas
    float veins = smoothstep(0.54, 0.88, f) * smoothstep(0.95, 0.1, uv.y);
    col = mix(col, colBronze, veins * 0.65);

    // Luz de tocha reativa ao cursor interagindo com a densidade da névoa
    float dist = length(p - m);
    float torch = exp(-dist * 2.5);
    col += colGold * torch * (0.28 + 0.55 * f);
    col += vec3(0.98, 0.86, 0.58) * exp(-dist * 6.5) * 0.24;

    // Vinheta cinematográfica
    float vig = smoothstep(1.35, 0.28, length(p));
    col *= mix(0.45, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const EMBER_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float cycle = fract((pos.y + 3.2) / 6.4 + uTime * aSpeed * 0.08);
    pos.y = cycle * 6.4 - 3.2;
    pos.x += sin(uTime * 0.9 + aPhase) * 0.22 + (uMouse.x - 0.5) * 0.55 * (1.0 - abs(pos.z) * 0.15);
    pos.y += (uMouse.y - 0.5) * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * (180.0 / max(1.0, -mvPosition.z));

    float fadeEnds = smoothstep(0.0, 0.15, cycle) * smoothstep(1.0, 0.78, cycle);
    vAlpha = fadeEnds * (0.55 + 0.45 * sin(uTime * 3.0 + aPhase));
  }
`;

const EMBER_FRAGMENT_SHADER = `
  precision highp float;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.04, d);
    vec3 col = mix(vec3(0.84, 0.50, 0.18), vec3(0.99, 0.89, 0.65), core);
    gl_FragColor = vec4(col, core * core * vAlpha);
  }
`;

function AbyssScene({
  paused,
  pointerRef,
}: {
  paused: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));
  const timeRef = useRef(0);

  const fogUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1280, 640) },
    }),
    []
  );

  const emberUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  const emberGeometry = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (((i * 73) % 1000) / 1000 - 0.5) * 9.5;
      positions[i * 3 + 1] = (((i * 37) % 1000) / 1000 - 0.5) * 6.4;
      positions[i * 3 + 2] = (((i * 97) % 1000) / 1000 - 0.5) * 4.2;
      scales[i] = 0.55 + ((i * 19) % 100) / 60;
      speeds[i] = 0.45 + ((i * 29) % 100) / 110;
      phases[i] = i * 0.71;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      emberGeometry.dispose();
    };
  }, [emberGeometry]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    smoothMouse.current.x = THREE.MathUtils.lerp(
      smoothMouse.current.x,
      pointerRef.current.x,
      delta * 5.5
    );
    smoothMouse.current.y = THREE.MathUtils.lerp(
      smoothMouse.current.y,
      pointerRef.current.y,
      delta * 5.5
    );

    fogUniforms.uResolution.value.set(state.size.width, state.size.height);
    fogUniforms.uMouse.value.copy(smoothMouse.current);
    emberUniforms.uMouse.value.copy(smoothMouse.current);

    if (!paused) {
      timeRef.current += delta;
      fogUniforms.uTime.value = timeRef.current;
      emberUniforms.uTime.value = timeRef.current;
    }
  });

  return (
    <>
      {/* Plano full-screen com FBM Domain Warping na GPU */}
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          uniforms={fogUniforms}
          vertexShader={FOG_VERTEX_SHADER}
          fragmentShader={FOG_FRAGMENT_SHADER}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {/* 260 brasas 3D reais na GPU com profundidade e AdditiveBlending */}
      <points geometry={emberGeometry}>
        <shaderMaterial
          uniforms={emberUniforms}
          vertexShader={EMBER_VERTEX_SHADER}
          fragmentShader={EMBER_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export function AbyssShaderStage3D() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: 1 - (event.clientY - rect.top) / rect.height,
    };
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0.5, y: 0.5 };
      }}
      className="relative h-[400px] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)] sm:h-[440px]"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <AbyssScene paused={paused || reducedMotion} pointerRef={pointerRef} />
      </Canvas>

      {/* Camada de conteúdo legível sobre o shader GLSL */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(9, 10, 9, 0.72) 0%, rgba(9, 10, 9, 0.25) 60%, transparent 100%)",
        }}
      >
        <img
          src={assetPath("/assets/brand/logo-febtith.png")}
          alt="FebTith"
          className="mb-4 h-16 w-auto object-contain mix-blend-lighten drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:h-20"
        />
        <p className="max-w-[44ch] font-[family-name:var(--font-display)] text-[length:clamp(1.5rem,2.6vw,2.25rem)] leading-[1.2] text-[var(--text-primary)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
          Névoa FBM em GLSL e 260 brasas 3D rodando direto na GPU.
        </p>
        <p className="mt-3 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          Mova o cursor para guiar o feixe de luz através da fumaça.
        </p>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Retomar shader GLSL" : "Pausar shader GLSL"}
          aria-pressed={paused}
          className="absolute right-3 bottom-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-surface)]/90 text-[var(--accent-gold)] transition-[border-color,background-color] duration-[150ms] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-elevated)]"
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
