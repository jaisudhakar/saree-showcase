/* A soft tanpura-style drone generated with WebAudio, used as the "sound"
   for the Muse film and reels (no audio files needed). */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let current = 0;

function pluck(freq: number, when: number) {
  if (!ctx || !master) return;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, when);
  out.gain.exponentialRampToValueAtTime(0.22, when + 0.04);
  out.gain.exponentialRampToValueAtTime(0.0001, when + 3.6);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2400, when);
  filter.frequency.exponentialRampToValueAtTime(500, when + 3);
  filter.connect(out);
  out.connect(master);
  // the "jawari" buzz: a few detuned harmonics
  [1, 2, 3, 4, 5].forEach((h, i) => {
    const o = ctx!.createOscillator();
    o.type = i === 0 ? "triangle" : "sine";
    o.frequency.value = freq * h * (1 + (i % 2 ? 0.0015 : -0.001));
    const g = ctx!.createGain();
    g.gain.value = 0.5 / (h * 1.2);
    o.connect(g).connect(filter);
    o.start(when);
    o.stop(when + 3.8);
  });
}

export function startDrone(sa = 138.59) {
  if (typeof window === "undefined") return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  stopDrone();
  ctx = ctx ?? new AC();
  void ctx.resume();
  master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 1.2);
  master.connect(ctx.destination);
  // Pa, Sa', Sa', Sa — the classic four-string cycle
  const cycle = [sa * 1.5, sa * 2, sa * 2, sa];
  let step = 0;
  const id = ++current;
  const tick = () => {
    if (!ctx || id !== current) return;
    pluck(cycle[step % 4], ctx.currentTime + 0.02);
    step++;
  };
  tick();
  timer = setInterval(tick, 1100);
}

export function stopDrone() {
  current++;
  if (timer) clearInterval(timer);
  timer = null;
  if (ctx && master) {
    const m = master;
    m.gain.cancelScheduledValues(ctx.currentTime);
    m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
    m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    setTimeout(() => m.disconnect(), 500);
  }
  master = null;
}
