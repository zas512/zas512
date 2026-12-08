"use client";
import { Castle, Check, Guitar, Orbit, Pause, Play, Radio, Sparkles, Volume2, X } from "lucide-react";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import styles from "./ambient-player.module.css";

const tracks = [
  { title: "Beyond the Horizon", detail: "Pipe organ · deep space", src: "/audio/beyond-the-horizon.mp3", Icon: Orbit },
  { title: "Winter Court", detail: "Low strings · frame drums", src: "/audio/winter-court.mp3", Icon: Castle },
  { title: "Derelict Signal", detail: "Industrial hum · horror", src: "/audio/derelict-signal.mp3", Icon: Radio },
  { title: "Ringbreak Dawn", detail: "Wordless choir · sci-fi", src: "/audio/ringbreak-dawn.mp3", Icon: Sparkles },
  { title: "Rooftops at Dusk", detail: "Plucked strings · stealth", src: "/audio/rooftops-at-dusk.mp3", Icon: Guitar },
];
const defaultVolume = 0.32;
const bands = [
  [3, 5],
  [5, 9],
  [9, 16],
  [16, 26],
  [26, 42]
] as const;

type AudioGraph = {
  context: AudioContext;
  analyser: AnalyserNode;
  gain: GainNode;
};

export function AmbientPlayer() {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelButton = useRef<HTMLButtonElement>(null);
  const bars = useRef<HTMLSpanElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const graph = useRef<AudioGraph | null>(null);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState(0);
  const [volume, setVolume] = useState(defaultVolume);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      void graph.current?.context.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    panelButton.current?.focus();
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => {
    const analyser = graph.current?.analyser;
    const wave = bars.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!playing || !analyser || !wave) return;
    const samples = new Uint8Array(analyser.frequencyBinCount);
    let frame = 0;
    const draw = () => {
      if (motion.matches || document.hidden) return;
      analyser.getByteFrequencyData(samples);
      bands.forEach(([low, high], index) => {
        const width = high - low;
        let total = 0;
        for (let bin = low; bin < high; bin++) total += samples[bin];
        const strength = Math.pow(total / (width * 255), 1.65);
        (wave.children[index] as HTMLElement).style.setProperty(
          "--level",
          String(0.19 + strength * 0.81)
        );
      });
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      for (const bar of wave.children)
        (bar as HTMLElement).style.removeProperty("--level");
      draw();
    };
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [playing]);

  function start(index = track) {
    const element = audio.current;
    if (!element) return;
    setError("");
    const src = tracks[index].src;
    if (element.getAttribute("src") !== src) element.src = src;

    if (!graph.current) {
      let context: AudioContext | undefined;
      try {
        context = new AudioContext();
        const gain = context.createGain();
        const analyser = context.createAnalyser();
        analyser.fftSize = 2048;
        analyser.minDecibels = -90;
        analyser.maxDecibels = -24;
        analyser.smoothingTimeConstant = 0.76;
        gain.gain.value = volume;
        context
          .createMediaElementSource(element)
          .connect(analyser)
          .connect(gain)
          .connect(context.destination);
        graph.current = { context, analyser, gain };
      } catch {
        void context?.close().catch(() => {});
        element.volume = volume;
      }
    }
    if (graph.current?.context.state === "suspended")
      void graph.current.context.resume().catch(() => {});
    void element.play().catch((reason: unknown) => {
      if (reason instanceof DOMException && reason.name === "AbortError")
        return;
      setError("Couldn’t play this track. Try again or choose another.");
      setOpen(true);
    });
  }

  function togglePlayer() {
    if (audio.current?.paused && !open) start();
    else setOpen((value) => !value);
  }

  function changeTrack(index: number) {
    const element = audio.current;
    if (!element || index === track) return;
    const keepPlaying = !element.paused;
    setTrack(index);
    setError("");
    if (keepPlaying) start(index);
    else {
      element.src = tracks[index].src;
      element.load();
    }
  }

  function changeVolume(value: number) {
    setVolume(value);
    if (graph.current) {
      graph.current.gain.gain.setTargetAtTime(
        value,
        graph.current.context.currentTime,
        0.035
      );
    } else if (audio.current) audio.current.volume = value;
  }

  const triggerLabel =
    playing || open ? "Music controls" : "Play ambient music";

  return (
    <div ref={root} className={styles.player}>
      <audio
        ref={audio}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      >
        <track
          kind="captions"
          src="data:text/vtt,WEBVTT%0A%0A00:00:00.000%20--%3E%2099:59:59.999%0AInstrumental%20ambient%20music%20plays."
          srcLang="en"
          label="English"
        />
      </audio>
      <button
        ref={trigger}
        type="button"
        className={`liquid-control ${styles.toggle}`}
        aria-label={triggerLabel}
        title={triggerLabel}
        aria-expanded={open}
        aria-controls={id}
        onClick={togglePlayer}
      >
        {playing ? (
          <span ref={bars} className={styles.wave} aria-hidden="true">
            {bands.map(([low]) => (
              <span key={low} />
            ))}
          </span>
        ) : (
          <Play aria-hidden="true" className="size-4 translate-x-px" />
        )}
      </button>

      <div
        id={id}
        className={`liquid-panel ${styles.panel}`}
        hidden={!open}
        aria-label="Music controls"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className={styles.status} data-playing={playing}>
              <span aria-hidden="true" /> {playing ? "Now playing" : "Paused"}
            </p>
            <p className="mt-1 font-display text-xl font-medium tracking-tight text-foreground">
              {tracks[track].title}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close music controls"
            onClick={() => {
              setOpen(false);
              trigger.current?.focus();
            }}
            className={`liquid-control ${styles.close}`}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className={styles.transport}>
          <button
            ref={panelButton}
            type="button"
            aria-label={playing ? "Pause music" : "Resume music"}
            className={`liquid-control liquid-selected ${styles.toggle}`}
            onClick={() => {
              if (audio.current?.paused) start();
              else audio.current?.pause();
            }}
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
          </button>
          <label className="flex min-w-0 flex-1 items-center gap-2 text-foreground-muted">
            <Volume2 aria-hidden="true" className="size-4 shrink-0" />
            <span className="sr-only">Music volume</span>
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round(volume * 100)}
              className={styles.slider}
              style={
                { "--volume": `${Math.round(volume * 100)}%` } as CSSProperties
              }
              onChange={(event) =>
                changeVolume(Number(event.target.value) / 100)
              }
            />
            <span
              aria-hidden="true"
              className="w-8 shrink-0 text-right text-xs tabular-nums"
            >
              {Math.round(volume * 100)}%
            </span>
          </label>
        </div>

        <div className={styles.tracks} aria-label="Choose a track">
          {tracks.map((entry, index) => (
            <button
              key={entry.src}
              type="button"
              aria-pressed={track === index}
              onClick={() => changeTrack(index)}
              className={styles.track}
            >
              <entry.Icon aria-hidden="true" className="size-4" />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{entry.title}</span>
                <span className="block text-xs text-foreground-muted">
                  {entry.detail}
                </span>
              </span>
              {track === index && (
                <Check
                  aria-hidden="true"
                  className="ml-auto size-3.5 text-accent"
                />
              )}
            </button>
          ))}
        </div>
        {error && (
          <p className="mt-3 text-xs leading-relaxed text-foreground-muted">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
