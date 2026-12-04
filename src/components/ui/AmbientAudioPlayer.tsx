"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";

const STORAGE_MUTED_KEY = "febtith_audio_muted";
const STORAGE_VOLUME_KEY = "febtith_audio_volume";
const DEFAULT_VOLUME = 0.2;

/**
 * Trilha sonora ambiente de FebTith (global entre rotas):
 * - Inicia bem leve (20%) com fade-in suave de ~1.2s
 * - Respeita autoplay dos navegadores: inicia automaticamente na primeira interação
 *   caso o navegador bloqueie o autoplay inicial (salvo se o usuário mutou antes)
 * - Botão direto para desativar/ativar + slider fino de volume acessível
 * - Pausa automaticamente quando a aba fica em segundo plano
 */
export function AmbientAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const userMutedRef = useRef<boolean>(false);
  const volumeRef = useRef<number>(DEFAULT_VOLUME);

  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);
  const [muted, setMuted] = useState<boolean>(false);
  const [playing, setPlaying] = useState<boolean>(false);
  const [sliderOpenMobile, setSliderOpenMobile] = useState<boolean>(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = 0;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const startVol = audio.volume;
      const startTime = performance.now();

      function step(now: number) {
        const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
        if (t < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = 0;
          onDone?.();
        }
      }

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return false;

    const targetVol = volumeRef.current;
    if (targetVol <= 0.001) return false;

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      setPlaying(true);
      fadeVolumeTo(audio, targetVol, 1200);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [fadeVolumeTo]);

  useEffect(() => {
    // Restaurar preferências salvas do visitante
    try {
      const savedMuted = window.localStorage.getItem(STORAGE_MUTED_KEY);
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);

      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          volumeRef.current = parsed;
          setVolume(parsed);
        }
      }

      if (savedMuted === "true") {
        userMutedRef.current = true;
        setMuted(true);
      }
    } catch {
      // localStorage indisponível em modo privado restrito
    }

    let armedUnlock = false;

    function removeUnlockListeners() {
      if (!armedUnlock) return;
      armedUnlock = false;
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    }

    async function handleFirstInteraction(event: Event) {
      // Se o clique já foi diretamente dentro do controle de áudio, deixa o próprio botão decidir
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-febtith-audio-control]")) {
        removeUnlockListeners();
        return;
      }

      removeUnlockListeners();
      if (!userMutedRef.current) {
        await startPlayback();
      }
    }

    // Tenta iniciar suavemente ao carregar; se bloqueado pelo browser, arma para o 1º gesto
    if (!userMutedRef.current) {
      startPlayback().then((started) => {
        if (!started && !userMutedRef.current) {
          armedUnlock = true;
          window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
          window.addEventListener("keydown", handleFirstInteraction, { passive: true });
        }
      });
    }

    function handleVisibility() {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          cancelFade();
          audio.pause();
        }
      } else if (!userMutedRef.current && volumeRef.current > 0.001) {
        startPlayback();
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      removeUnlockListeners();
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelFade();
    };
  }, [cancelFade, startPlayback]);

  function persistState(nextMuted: boolean, nextVolume: number) {
    try {
      window.localStorage.setItem(STORAGE_MUTED_KEY, String(nextMuted));
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(nextVolume));
    } catch {
      // ignorar
    }
  }

  async function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!muted && playing) {
      // Desativar com fade-out suave
      userMutedRef.current = true;
      setMuted(true);
      persistState(true, volumeRef.current);
      fadeVolumeTo(audio, 0, 320, () => {
        audio.pause();
        setPlaying(false);
      });
      return;
    }

    // Ativar som (se o volume estava em 0, volta para 20%)
    const restoredVol = volumeRef.current <= 0.01 ? DEFAULT_VOLUME : volumeRef.current;
    volumeRef.current = restoredVol;
    setVolume(restoredVol);
    userMutedRef.current = false;
    setMuted(false);
    persistState(false, restoredVol);
    await startPlayback();
  }

  async function handleVolumeChange(nextPercent: number) {
    const nextVol = Math.max(0, Math.min(1, nextPercent / 100));
    volumeRef.current = nextVol;
    setVolume(nextVol);

    const audio = audioRef.current;
    if (!audio) return;

    if (nextVol <= 0.001) {
      userMutedRef.current = true;
      setMuted(true);
      cancelFade();
      audio.volume = 0;
      audio.pause();
      setPlaying(false);
      persistState(true, 0);
      return;
    }

    userMutedRef.current = false;
    setMuted(false);
    persistState(false, nextVol);

    if (audio.paused) {
      try {
        audio.muted = false;
        audio.volume = nextVol;
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      cancelFade();
      audio.volume = nextVol;
    }
  }

  const isAudible = !muted && playing && volume > 0.001;
  const percent = Math.round((muted ? 0 : volume) * 100);

  return (
    <div
      data-febtith-audio-control
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-[var(--radius-lg)] border border-[var(--border-ornate)] bg-[var(--bg-section)]/95 px-2.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.7)] backdrop-blur-md"
      role="region"
      aria-label="Controle de trilha sonora de FebTith"
    >
      <audio
        ref={audioRef}
        src={assetPath("/assets/audio/febtith-ambient.mp3")}
        loop
        preload="none"
      />

      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={isAudible}
        aria-label={isAudible ? "Desativar música de fundo" : "Ativar música de fundo"}
        title={isAudible ? "Desativar música" : "Ativar música"}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border px-3 text-[length:var(--text-sm)] font-medium transition-[border-color,color,background-color] duration-[150ms] ease-out",
          isAudible
            ? "border-[var(--border-gold)] bg-[var(--accent-gold-subtle)] text-[var(--accent-gold)]"
            : "border-transparent bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-ornate)] hover:text-[var(--text-primary)]"
        )}
      >
        {muted || volume <= 0.001 ? (
          <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : volume < 0.45 ? (
          <Volume1 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}

        <span className="hidden sm:inline">{isAudible ? "Trilha" : "Mudo"}</span>

        {/* Barras sutis de áudio quando tocando */}
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-3 items-end gap-[2px]",
            !isAudible && "opacity-30"
          )}
        >
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              isAudible ? "febtith-eq-bar-1 h-2.5" : "h-1"
            )}
          />
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              isAudible ? "febtith-eq-bar-2 h-3" : "h-1.5"
            )}
          />
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              isAudible ? "febtith-eq-bar-3 h-2" : "h-1"
            )}
          />
        </span>
      </button>

      {/* Controle de volume — sempre visível no desktop e expansível no mobile */}
      <button
        type="button"
        onClick={() => setSliderOpenMobile((v) => !v)}
        aria-expanded={sliderOpenMobile}
        aria-label="Ajustar volume da música"
        className="inline-flex h-10 min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[length:var(--text-sm)] tabular-nums text-[var(--text-muted)] sm:hidden"
      >
        {percent}%
      </button>

      <div
        className={cn(
          "items-center gap-2 pr-1.5",
          sliderOpenMobile ? "flex" : "hidden sm:flex"
        )}
      >
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={percent}
          onChange={(e) => handleVolumeChange(Number(e.target.value))}
          aria-label="Volume da música de fundo"
          className="h-1.5 w-20 cursor-pointer accent-[var(--accent-gold)]"
        />
        <span className="hidden w-9 text-right tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)] sm:inline">
          {percent}%
        </span>
      </div>
    </div>
  );
}
