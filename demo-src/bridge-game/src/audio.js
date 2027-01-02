const MUTE_KEY = "gatedock.bridge-game.muted";

export function loadMuted() {
  try {
    const stored = localStorage.getItem(MUTE_KEY);
    if (stored === null) return true;
    return stored !== "0";
  } catch {
    return true;
  }
}

export function saveMuted(muted) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    /* ignore quota / private mode */
  }
}

export function createAudio() {
  let ctx = null;

  function ensure() {
    if (!ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, duration, type, gainValue, muted) {
    if (muted) return;
    const audio = ensure();
    if (!audio) return;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = gainValue;
    osc.connect(gain);
    gain.connect(audio.destination);
    const now = audio.currentTime;
    gain.gain.setValueAtTime(gainValue, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    send(muted) {
      tone(420, 0.08, "triangle", 0.05, muted);
    },
    ok(muted) {
      tone(660, 0.12, "sine", 0.05, muted);
    },
    crash(muted) {
      tone(110, 0.28, "sawtooth", 0.06, muted);
    },
    level(muted) {
      tone(520, 0.1, "square", 0.04, muted);
      setTimeout(() => tone(780, 0.14, "square", 0.04, muted), 90);
    },
  };
}
