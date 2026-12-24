/**
 * Ambiente sonoro generado con Web Audio: no necesita archivos ni tiene derechos de terceros.
 * Empieza apagado; solo suena si el usuario lo activa.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer: number | null = null;
let enabled = false;

function note(freq: number, start: number, length: number, volume: number) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + Math.min(0.6, length / 3));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export function setSound(on: boolean) {
  enabled = on;
  if (on) {
    ctx ??= new AudioContext();
    if (!master) {
      master = ctx.createGain();
      master.connect(ctx.destination);
    }
    void ctx.resume();
    master.gain.value = 0.5;
    const tick = () => {
      if (!ctx) return;
      const t = ctx.currentTime;
      note(SCALE[Math.floor(Math.random() * SCALE.length)], t, 3.2, 0.07);
      note(SCALE[Math.floor(Math.random() * 4)] / 2, t + 0.4, 4.5, 0.05);
    };
    tick();
    timer ??= window.setInterval(tick, 1900);
  } else {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    if (master) master.gain.value = 0;
  }
}

/** Silencia temporalmente (mientras suena el video). */
export function duckSound(duck: boolean) {
  if (master && enabled) master.gain.value = duck ? 0 : 0.5;
}

export function chime() {
  if (!ctx || !enabled) return;
  const t = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, t + i * 0.09, 1.2, 0.09));
}
