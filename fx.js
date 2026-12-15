// Confetti (canvas) and short synth sounds (WebAudio). No asset files.
(function (root) {
  let ctx;
  const audio = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());
  function tone(freqs, dur = 0.09, type = "triangle", gap = 0.07) {
    if (!root.FX.sound) return;
    try {
      const a = audio();
      freqs.forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * gap;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
      });
    } catch {}
  }

  function confetti(n = 90) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "confetti";
    const dpr = devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    const g = c.getContext("2d");
    if (!g) return c.remove(); // effects must never block the answer flow
    g.scale(dpr, dpr);
    const colors = ["#22c55e", "#ffd43b", "#ff6b6b", "#4dabf7", "#b197fc", "#ff922b"];
    const ps = Array.from({ length: n }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 80, y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, c: colors[(Math.random() * colors.length) | 0],
    }));
    let frames = 0;
    (function step() {
      g.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of ps) {
        p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= 0.99;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
      }
      if (++frames < 110) requestAnimationFrame(step); else c.remove();
    })();
  }

  root.FX = {
    sound: true,
    unlock: () => { try { audio().resume(); } catch {} }, // iOS needs a user gesture before audio
    right: () => tone([660, 880]),
    wrong: () => tone([220, 180], 0.14, "sawtooth"),
    tap: () => tone([520], 0.04, "sine"),
    level: () => tone([523, 659, 784, 1047], 0.12),
    confetti,
  };
})(self);
