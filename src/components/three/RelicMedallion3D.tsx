"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

interface MedallionSceneProps {
  paused: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function MedallionMesh({ paused, pointerRef }: MedallionSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const torchLightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const emblemTex = useLoader(THREE.TextureLoader, assetPath("/assets/brand/emblema-arvore.png"));

  useEffect(() => {
    emblemTex.colorSpace = THREE.SRGBColorSpace;
    emblemTex.anisotropy = 8;
    emblemTex.needsUpdate = true;
  }, [emblemTex]);

  const particlePositions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 5;
      const radius = 1.9 + ((i * 37) % 100) / 48;
      const y = (((i * 53) % 100) / 100 - 0.5) * 3.2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    return geo;
  }, [particlePositions]);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
    };
  }, [particleGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (torchLightRef.current) {
      const targetX = px * 3.8;
      const targetY = py * 2.8;
      torchLightRef.current.position.x = THREE.MathUtils.lerp(
        torchLightRef.current.position.x,
        targetX,
        delta * 6
      );
      torchLightRef.current.position.y = THREE.MathUtils.lerp(
        torchLightRef.current.position.y,
        targetY,
        delta * 6
      );
      torchLightRef.current.intensity = paused ? 24 : 24 + Math.sin(t * 3.4) * 3.5;
    }

    if (paused) return;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        px * 0.48 + Math.sin(t * 0.45) * 0.14,
        delta * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -py * 0.34,
        delta * 3.5
      );
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += delta * 0.22;
      ringOuterRef.current.rotation.x = Math.PI * 0.18 + Math.sin(t * 0.5) * 0.08;
    }

    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= delta * 0.34;
      ringInnerRef.current.rotation.y = Math.PI * 0.22 + Math.cos(t * 0.4) * 0.1;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.11;
    }
  });

  return (
    <>
      <color attach="background" args={["#090A09"]} />
      <fog attach="fog" args={["#090A09", 6.5, 13]} />

      {/* Iluminação cinematográfica PBR de 3 pontos + tocha interativa */}
      <ambientLight intensity={0.45} color="#f0e6d2" />
      <directionalLight position={[-4, 5, 4]} intensity={2.2} color="#f3d9a4" />
      <directionalLight position={[4, -3, -2]} intensity={1.1} color="#aa854b" />
      <pointLight
        ref={torchLightRef}
        position={[1.4, 0.8, 2.8]}
        intensity={24}
        distance={10}
        decay={2}
        color="#f6cf82"
      />

      <group ref={groupRef}>
        {/* Corpo metálico esculpido do medalhão */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.52, 1.52, 0.16, 72]} />
          <meshStandardMaterial
            color="#201d16"
            metalness={0.88}
            roughness={0.32}
          />
        </mesh>

        {/* Face frontal com relevo PBR da Árvore dos Reis Caídos */}
        <mesh position={[0, 0, 0.085]}>
          <circleGeometry args={[1.46, 72]} />
          <meshStandardMaterial
            map={emblemTex}
            bumpMap={emblemTex}
            bumpScale={0.09}
            metalness={0.76}
            roughness={0.34}
            emissive="#5c431c"
            emissiveMap={emblemTex}
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Face traseira espelhada (para rotação 360º com OrbitControls) */}
        <mesh position={[0, 0, -0.085]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[1.46, 72]} />
          <meshStandardMaterial
            map={emblemTex}
            bumpMap={emblemTex}
            bumpScale={0.09}
            metalness={0.76}
            roughness={0.34}
            emissive="#5c431c"
            emissiveMap={emblemTex}
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Aro externo torneado em ouro/bronze */}
        <mesh>
          <torusGeometry args={[1.56, 0.065, 24, 96]} />
          <meshStandardMaterial
            color="#cfb076"
            metalness={0.94}
            roughness={0.22}
          />
        </mesh>

        {/* Anel orbital rúnico externo */}
        <mesh ref={ringOuterRef}>
          <torusGeometry args={[2.08, 0.016, 12, 96]} />
          <meshStandardMaterial
            color="#cfb076"
            metalness={0.9}
            roughness={0.25}
            emissive="#8d6a32"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Anel orbital rúnico interno */}
        <mesh ref={ringInnerRef}>
          <torusGeometry args={[1.86, 0.012, 12, 84]} />
          <meshStandardMaterial
            color="#aa854b"
            metalness={0.85}
            roughness={0.3}
            emissive="#6e4e1e"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Partículas douradas orbitais em 3D */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#e8c884"
          size={0.048}
          sizeAttenuation
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.65}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

export function RelicMedallion3D() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0.25, y: 0.15 });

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
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((event.clientY - rect.top) / rect.height) * 2 - 1),
    };
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0.25, y: 0.15 };
      }}
      className="relative h-[420px] w-full cursor-grab overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)] active:cursor-grabbing sm:h-[480px]"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <MedallionMesh paused={paused || reducedMotion} pointerRef={pointerRef} />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute top-4 left-4 rounded-[var(--radius-sm)] border border-[var(--border-ornate)] bg-[var(--bg-void)]/80 px-3 py-1.5 text-[length:var(--text-sm)] text-[var(--text-muted)] backdrop-blur-sm">
        Mova o mouse para iluminar · Arraste para girar 360°
      </div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Retomar cena 3D" : "Pausar cena 3D"}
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
