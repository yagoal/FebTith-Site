"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";

const STORAGE_MUTED_KEY = "febtith_audio_v2_muted";
const STORAGE_VOLUME_KEY = "febtith_audio_v2_volume";

/**
 * Calibração de ganho para trilha de fundo:
 * - Slider começa em 50% (bem suave, só dando o clima)
 * - 100% no slider equivale a 22% de volume real do MP3 (nunca estoura o ouvido)
 */
const DEFAULT_UI_VOLUME = 0.5;
const MAX_AUDIO_GAIN = 0.22;

function toRealGain(uiVolume: number): number {
  const clamped = Math.max(0, Math.min(1, uiVolume));
  // Curva suave: 50% no slider -> ~9.5% real; 100% no slider -> 22% real
  return Math.pow(clamped, 1.2) * MAX_AUDIO_GAIN;
}

/**
 * Trilha sonora ambiente de FebTith (global entre rotas):
 * - Nasce ligada por padrão em 50% (som suave de fundo) com fade-in de 1.2s
 * - Se o navegador bloquear autoplay inicial, entra automaticamente no 1º gesto na página
 * - Botão direto para desativar/ativar + slider de volume (0%–100%)
 * - Pausa automaticamente quando a aba fica em segundo plano
 */
export function AmbientAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const userMutedRef = useRef<boolean>(false);
  const uiVolumeRef = useRef<number>(DEFAULT_UI_VOLUME);

  const [uiVolume, setUiVolume] = useState<number>(DEFAULT_UI_VOLUME);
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
    (audio: HTMLAudioElement, targetGain: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const startVol = audio.volume;
      const startTime = performance.now();

      function step(now: number) {
        const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = Math.max(0, Math.min(1, startVol + (targetGain - startVol) * eased));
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

    const targetGain = toRealGain(uiVolumeRef.current);
    if (targetGain <= 0.0005) return false;

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      setPlaying(true);
      fadeVolumeTo(audio, targetGain, 1200);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [fadeVolumeTo]);

  useEffect(() => {
    try {
      const savedMuted = window.localStorage.getItem(STORAGE_MUTED_KEY);
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);

      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          uiVolumeRef.current = parsed;
          setUiVolume(parsed);
        }
      }

      if (savedMuted === "true") {
        userMutedRef.current = true;
        setMuted(true);
      }
    } catch {
      // localStorage indisponível
    }

    let armedUnlock = false;

    function removeUnlockListeners() {
      if (!armedUnlock) return;
      armedUnlock = false;
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("pointerdown", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    async function handleFirstInteraction(event: Event) {
      if (userMutedRef.current) {
        removeUnlockListeners();
        return;
      }

      // Se o clique foi diretamente dentro do controle de áudio, deixa o próprio controle agir
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-febtith-audio-control]")) {
        removeUnlockListeners();
        return;
      }

      const started = await startPlayback();
      // Só remove os listeners quando o navegador realmente liberar a reprodução
      if (started) {
        removeUnlockListeners();
      }
    }

    if (!userMutedRef.current) {
      startPlayback().then((started) => {
        if (!started && !userMutedRef.current) {
          armedUnlock = true;
          window.addEventListener("click", handleFirstInteraction, { capture: true, passive: true });
          window.addEventListener("pointerdown", handleFirstInteraction, { capture: true, passive: true });
          window.addEventListener("touchend", handleFirstInteraction, { capture: true, passive: true });
          window.addEventListener("keydown", handleFirstInteraction, { capture: true, passive: true });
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
      } else if (!userMutedRef.current && uiVolumeRef.current > 0.001) {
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

  function persistState(nextMuted: boolean, nextUiVolume: number) {
    try {
      window.localStorage.setItem(STORAGE_MUTED_KEY, String(nextMuted));
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(nextUiVolume));
    } catch {
      // ignorar
    }
  }

  async function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    // Se o som está ativo (ou armado esperando o 1º clique), clicar desativa se já está tocando;
    // se ainda estava bloqueado pelo navegador antes do 1º gesto, o 1º clique inicia a música!
    if (!muted && playing) {
      userMutedRef.current = true;
      setMuted(true);
      persistState(true, uiVolumeRef.current);
      fadeVolumeTo(audio, 0, 320, () => {
        audio.pause();
        setPlaying(false);
      });
      return;
    }

    if (!muted && !playing) {
      // Estava ligado por padrão mas aguardando gesto do browser: tenta iniciar agora;
      // se já puder mutar explicitamente, o próximo clique muta
      const started = await startPlayback();
      if (!started) {
        userMutedRef.current = true;
        setMuted(true);
        persistState(true, uiVolumeRef.current);
      }
      return;
    }

    // Estava mutado: reativa em 50% (se estava zerado) ou no último volume
    const restoredVol = uiVolumeRef.current <= 0.01 ? DEFAULT_UI_VOLUME : uiVolumeRef.current;
    uiVolumeRef.current = restoredVol;
    setUiVolume(restoredVol);
    userMutedRef.current = false;
    setMuted(false);
    persistState(false, restoredVol);
    await startPlayback();
  }

  async function handleVolumeChange(nextPercent: number) {
    const nextUi = Math.max(0, Math.min(1, nextPercent / 100));
    uiVolumeRef.current = nextUi;
    setUiVolume(nextUi);

    const audio = audioRef.current;
    if (!audio) return;

    if (nextUi <= 0.001) {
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
    persistState(false, nextUi);

    const realGain = toRealGain(nextUi);
    if (audio.paused) {
      try {
        audio.muted = false;
        audio.volume = realGain;
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      cancelFade();
      audio.volume = realGain;
    }
  }

  // Estado visual reflete se a trilha está ativada (não fica "Mudo" só por bloqueio de autoplay)
  const isEnabled = !muted && uiVolume > 0.001;
  const percent = Math.round((muted ? 0 : uiVolume) * 100);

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
        preload="auto"
      />

      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={isEnabled}
        aria-label={isEnabled ? "Desativar música de fundo" : "Ativar música de fundo"}
        title={isEnabled ? "Desativar música" : "Ativar música"}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border px-3 text-[length:var(--text-sm)] font-medium transition-[border-color,color,background-color] duration-[150ms] ease-out",
          isEnabled
            ? "border-[var(--border-gold)] bg-[var(--accent-gold-subtle)] text-[var(--accent-gold)]"
            : "border-transparent bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-ornate)] hover:text-[var(--text-primary)]"
        )}
      >
        {!isEnabled ? (
          <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : uiVolume < 0.45 ? (
          <Volume1 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}

        <span className="hidden sm:inline">{isEnabled ? "Trilha" : "Mudo"}</span>

        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-3 items-end gap-[2px]",
            !isEnabled && "opacity-30"
          )}
        >
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              playing && isEnabled ? "febtith-eq-bar-1 h-2.5" : isEnabled ? "h-1.5" : "h-1"
            )}
          />
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              playing && isEnabled ? "febtith-eq-bar-2 h-3" : isEnabled ? "h-2.5" : "h-1.5"
            )}
          />
          <span
            className={cn(
              "w-[2px] rounded-full bg-current",
              playing && isEnabled ? "febtith-eq-bar-3 h-2" : isEnabled ? "h-1.5" : "h-1"
            )}
          />
        </span>
      </button>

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
