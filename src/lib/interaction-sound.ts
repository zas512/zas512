const toolkitKey = "portfolio-toolkit-sound";

type Note = readonly [
  frequency: number, end: number, delay: number, length: number,
  attack: number, volume: number,
];

const cues = {
  tap: [[510, 320, 0, 0.052, 0.004, 0.052], [1190, 800, 0, 0.024, 0.002, 0.017]],
  nav: [[440, 325, 0, 0.079, 0.004, 0.074], [880, 823, 0.007, 0.105, 0.011, 0.038], [1320, 1250, 0.009, 0.068, 0.008, 0.016]],
  back: [[450, 250, 0, 0.089, 0.006, 0.061], [745, 575, 0.012, 0.091, 0.009, 0.028]],
  open: [[280, 490, 0, 0.26, 0.095, 0.046], [430, 710, 0.025, 0.21, 0.10, 0.026]],
  copied: [[660, 660, 0, 0.18, 0.012, 0.052], [880, 880, 0.095, 0.20, 0.012, 0.05]],
  shimmer: [[1040, 1025, 0, 0.16, 0.025, 0.016], [1310, 1300, 0.045, 0.18, 0.03, 0.013], [1568, 1550, 0.09, 0.18, 0.035, 0.011]],
} as const satisfies Record<string, readonly Note[]>;

export type SoundCue = keyof typeof cues;

let context: AudioContext | undefined;
let master: GainNode | undefined;
let lastCue = -Infinity;
let toolkitPlayed = false;

export async function unlockSound() {
  try {
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.connect(context.destination);
    }
    if (context.state !== "running") await context.resume();
  } catch {
    // Sound must never prevent navigation or a clipboard action.
  }
}

export function playSound(cue: SoundCue) {
  if (context?.state !== "running" || !master || document.hidden) return false;
  const start = context.currentTime;
  if (start - lastCue < 0.1 && cue !== "copied") return false;
  lastCue = start;
  for (const [hz, end, delay, length, attack, volume] of cues[cue]) {
    const tone = context.createOscillator();
    const envelope = context.createGain();
    const t = start + delay;
    tone.frequency.setValueAtTime(hz, t);
    tone.frequency.exponentialRampToValueAtTime(end, t + length);
    envelope.gain.setValueAtTime(0.0001, t);
    envelope.gain.exponentialRampToValueAtTime(volume, t + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + length);
    tone.connect(envelope).connect(master);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
    tone.start(t);
    tone.stop(t + length);
  }
  return true;
}

export function playToolkitShimmer() {
  if (toolkitPlayed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem(toolkitKey)) return;
  } catch {
    // Fall back to one play per page load.
  }
  if (!playSound("shimmer")) return;
  toolkitPlayed = true;
  try {
    sessionStorage.setItem(toolkitKey, "played");
  } catch {
    // Storage is optional.
  }
}
