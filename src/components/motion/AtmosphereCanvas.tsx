"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AtmosphereCanvasProps {
  children: ReactNode;
  className?: string;
  particleCount?: number;
}

interface Ember {
  x: number;
  y: number;
  depth: number;
  radius: number;
  speedY: number;
  driftX: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

/**
 * Atmosfera Cinematográfica Dark Fantasy (FebTith):
 * - Névoa sombria em camadas lentas
 * - Brasas luminosas em 3 planos de profundidade (ouro + brasa âmbar)
 * - Spotlight de tocha com inércia (lerp suave) seguindo o cursor
 * - Botão Pausar/Retomar obrigatório e suporte automático a prefers-reduced-motion
 */
export function AtmosphereCanvas({
  children,
  className,
  particleCount = 72,
}: AtmosphereCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetPointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.72,
    y: 0.48,
    active: false,
  });
  const smoothPointerRef = useRef<{ x: number; y: number; intensity: number }>({
    x: 0.72,
    y: 0.48,
    intensity: 0.55,
  });

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let rafId = 0;

    const embers: Ember[] = Array.from({ length: particleCount }, (_, i) => {
      const depth = 0.35 + ((i * 29) % 100) / 140;
      return {
        x: ((i * 67 + 13) % 100) / 100,
        y: ((i * 41 + 7) % 100) / 100,
        depth,
        radius: 0.9 + depth * 2.1,
        speedY: (0.00025 + ((i % 7) * 0.00009)) * depth,
        driftX: (i % 2 === 0 ? 1 : -1) * (0.0001 + (i % 5) * 0.00004),
        alpha: 0.32 + depth * 0.48,
        phase: i * 0.85,
        warm: i % 3 === 0,
      };
    });

    function resize() {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(timeMs: number, animate: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Inércia suave do feixe de tocha
      const target = targetPointerRef.current;
      const smooth = smoothPointerRef.current;
      const lerp = animate ? 0.085 : 1;
      smooth.x += (target.x - smooth.x) * lerp;
      smooth.y += (target.y - smooth.y) * lerp;
      const targetIntensity = target.active ? 1 : 0.52;
      smooth.intensity += (targetIntensity - smooth.intensity) * lerp;

      // Névoa atmosférica inferior (calor sutil das raízes/brasas)
      const mistWave = animate ? Math.sin(timeMs * 0.00045) * width * 0.08 : 0;
      const bottomGlow = ctx.createRadialGradient(
        width * 0.5 + mistWave,
        height * 1.08,
        20,
        width * 0.5 + mistWave,
        height * 1.0,
        Math.max(width, height) * 0.85
      );
      bottomGlow.addColorStop(0, "rgba(170, 115, 52, 0.24)");
      bottomGlow.addColorStop(0.45, "rgba(120, 88, 42, 0.09)");
      bottomGlow.addColorStop(1, "rgba(9, 10, 9, 0)");
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      // Spotlight de tocha acompanhando o cursor
      const fx = smooth.x * width;
      const fy = smooth.y * height;
      const radius = Math.max(width, height) * (0.42 + smooth.intensity * 0.14);
      const torch = ctx.createRadialGradient(fx, fy, 6, fx, fy, radius);
      torch.addColorStop(0, `rgba(235, 206, 145, ${(0.32 * smooth.intensity).toFixed(3)})`);
      torch.addColorStop(0.28, `rgba(207, 176, 118, ${(0.16 * smooth.intensity).toFixed(3)})`);
      torch.addColorStop(0.62, `rgba(170, 125, 65, ${(0.05 * smooth.intensity).toFixed(3)})`);
      torch.addColorStop(1, "rgba(9, 10, 9, 0)");
      ctx.fillStyle = torch;
      ctx.fillRect(0, 0, width, height);

      // Brasas luminosas em 3 camadas
      for (const ember of embers) {
        if (animate) {
          ember.y -= ember.speedY * 16;
          ember.x += Math.sin(timeMs * 0.001 + ember.phase) * ember.driftX * 16;

          // Leve turbulência perto do ponteiro
          if (target.active) {
            const dx = ember.x - smooth.x;
            const dy = ember.y - smooth.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.035 && distSq > 0.0001) {
              ember.x += dx * 0.004;
              ember.y -= 0.0015;
            }
          }

          if (ember.y < -0.05) {
            ember.y = 1.05;
            ember.x = (ember.x + 0.37) % 1;
          }
          if (ember.x < -0.03) ember.x = 1.03;
          if (ember.x > 1.03) ember.x = -0.03;
        }

        const px = ember.x * width;
        const py = ember.y * height;
        const pulse = animate ? 0.65 + 0.35 * Math.sin(timeMs * 0.003 + ember.phase) : 0.85;
        const opacity = Math.min(1, ember.alpha * pulse);

        // Halo quente ao redor da brasa
        const halo = ctx.createRadialGradient(px, py, 0, px, py, ember.radius * 4.2);
        if (ember.warm) {
          halo.addColorStop(0, `rgba(246, 200, 120, ${(opacity * 0.95).toFixed(3)})`);
          halo.addColorStop(0.45, `rgba(205, 118, 48, ${(opacity * 0.42).toFixed(3)})`);
          halo.addColorStop(1, "rgba(205, 118, 48, 0)");
        } else {
          halo.addColorStop(0, `rgba(245, 224, 172, ${(opacity * 0.95).toFixed(3)})`);
          halo.addColorStop(0.45, `rgba(207, 176, 118, ${(opacity * 0.38).toFixed(3)})`);
          halo.addColorStop(1, "rgba(207, 176, 118, 0)");
        }

        ctx.beginPath();
        ctx.arc(px, py, ember.radius * 4.2, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        // Núcleo incandescente
        ctx.beginPath();
        ctx.arc(px, py, ember.radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 241, 206, ${opacity.toFixed(3)})`;
        ctx.fill();
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const shouldAnimate = !paused && !reducedMotion;

    if (!shouldAnimate) {
      drawFrame(0, false);
    } else {
      const tick = (now: number) => {
        if (!document.hidden) {
          drawFrame(now, true);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [paused, reducedMotion, particleCount]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    targetPointerRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      active: true,
    };
  }

  function handlePointerLeave() {
    targetPointerRef.current = { x: 0.72, y: 0.48, active: false };
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-ornate)] bg-[var(--bg-void)]",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative">{children}</div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Retomar efeito atmosférico" : "Pausar efeito atmosférico"}
          aria-pressed={paused}
          className="absolute right-3 bottom-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-surface)]/90 text-[var(--accent-gold)] transition-[border-color,background-color] duration-[150ms] ease-out hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-elevated)]"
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
