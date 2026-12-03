let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.06, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

export function playStepSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.05, 'triangle', 0.03);
}

export function playQuestClaimSound(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0.1, 'triangle', 0.07, 0);
  playTone(783.99, 0.12, 'triangle', 0.07, 0.08);
  playTone(1046.5, 0.2, 'sine', 0.08, 0.16);
}

export function playSpinStartSound(enabled: boolean) {
  if (!enabled) return;
  [330, 392, 440, 523, 659].forEach((f, idx) => {
    playTone(f, 0.07, 'sine', 0.05, idx * 0.07);
  });
}

export function playCardRevealSound(enabled: boolean, isHighTier: boolean) {
  if (!enabled) return;
  if (isHighTier) {
    playTone(523.25, 0.14, 'triangle', 0.08, 0);
    playTone(659.25, 0.14, 'triangle', 0.08, 0.09);
    playTone(783.99, 0.16, 'triangle', 0.08, 0.18);
    playTone(1046.5, 0.3, 'sine', 0.09, 0.28);
  } else {
    playTone(659.25, 0.12, 'sine', 0.06, 0);
    playTone(880, 0.16, 'sine', 0.06, 0.08);
  }
}
