// Wordfall's sounds: short synthesized WebAudio blips, no audio files and
// no network. Everything is an oscillator through a gain envelope; M mutes.
const SOUNDS = {
  tick: { frequency: 660, duration: 0.05, type: 'sine', volume: 0.12 },
  invalid: { frequency: 160, duration: 0.18, type: 'sawtooth', volume: 0.1 },
  valid: { frequency: 523, duration: 0.12, type: 'triangle', volume: 0.16 },
  shake: { frequency: 392, duration: 0.3, type: 'triangle', volume: 0.16 },
  win: { frequency: 784, duration: 0.5, type: 'triangle', volume: 0.18 },
  lose: { frequency: 220, duration: 0.4, type: 'sine', volume: 0.12 },
};

export function createAudio() {
  return { context: null, muted: false };
}

function ensureContext(audio) {
  if (audio.context) return audio.context;
  try {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    audio.context = new Ctor();
  } catch {
    return null;
  }
  return audio.context;
}

/** Play one named blip; silent when muted or when audio is unavailable. */
export function playSound(audio, name) {
  if (audio.muted) return;
  const spec = SOUNDS[name];
  if (!spec) return;
  const context = ensureContext(audio);
  if (!context) return;
  if (context.state === 'suspended') void context.resume();
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = spec.type;
  oscillator.frequency.setValueAtTime(spec.frequency, now);
  if (name === 'valid' || name === 'shake' || name === 'win') {
    // A rising second note turns a blip into a little chime.
    oscillator.frequency.setValueAtTime(spec.frequency * 1.5, now + spec.duration * 0.6);
  }
  gain.gain.setValueAtTime(spec.volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + spec.duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + spec.duration + 0.02);
}
