let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playHollowChime(
  kind: 'navigate' | 'select' | 'toggle' | 'theme' = 'navigate',
  muted = false
) {
  if (muted) return;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const freqMap: Record<typeof kind, number[]> = {
      navigate: [523.25, 659.25],
      select: [587.33],
      toggle: [440, 554.37],
      theme: [392, 523.25, 659.25],
    };

    const notes = freqMap[kind];
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[0], now);
    if (notes[1]) {
      osc.frequency.exponentialRampToValueAtTime(notes[1], now + 0.08);
    }
    if (notes[2]) {
      osc.frequency.exponentialRampToValueAtTime(notes[2], now + 0.16);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  } catch {
    // Audio playback may be blocked prior to gesture; ignore safely
  }
}
