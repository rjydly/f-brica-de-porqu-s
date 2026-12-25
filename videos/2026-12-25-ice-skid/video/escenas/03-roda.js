// «But a wheel only grips while it’s rolling. Lock it, and it’s not a wheel anymore. It’s a skate.» La rueda rueda contenta; un candado la bloquea; le sale una cuchilla y se escapa patinando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { corazones, fondo, letrero, nieva, rayas, rueda, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", RUEDA = f.en("rolling"), CIERRA = f.en("lock"), PATIN = f.en("skate");
export function pinta(c, t) {
  const g = t > CIERRA - 0.05, k = p.rebota(p.rango(t, f.en("it's", 3) - 0.1, f.en("it's", 3) + 0.15)), h = t > PATIN - 0.25, w = Math.sin(t * 6), X = h ? 540 + 120 * Math.sin((t - PATIN) * 3.4) : 540 + 40 * Math.sin(t * 2) * (g ? 0.2 : 1);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [RUEDA, 1], [CIERRA, 1.06], [PATIN, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    fondo(c, "#c4daf8", "#b8d0f4", 1960, "#8fb4e0"); nieva(c, t); c.fillStyle = "#b8d6f5"; for (let i = 0; i < 6; i++) { c.beginPath(); c.roundRect(((i * 400 - (g ? 0 : t * 640)) % 2400 + 2400) % 2400 - 700, 2010, 200, 18, 9); c.fill(); } c.save(); c.translate(X, 1640); c.rotate(h ? 0.14 * Math.sin((t - PATIN) * 3.4 + 1) : 0); rueda(c, 0, h ? -150 : 0, h ? 270 : 300, g ? 0.3 : t * 5, t, { boca: h ? "o" : g ? "mal" : "risa", cejas: g ? -0.8 : 0, patin: h ? k : 0 }); if (g && !h) { const q = p.rebota(p.rango(t, CIERRA - 0.05, CIERRA + 0.15)); c.save(); c.translate(0, 210); c.scale(q, q); e.objeto(c, (c) => { tira(c, [-70, -20, -70, -130, 0, -130], 30, "#c9cfe0"); tira(c, [0, -130, 70, -130, 70, -20], 30, "#c9cfe0"); e.caja(c, -120, -40, 240, 180, 26, "#ffd23f"); e.bola(c, 0, 40, 26, "#2b2a45"); }); c.restore(); } c.restore(); if (!g) corazones(c, 540, 1300, t, { n: 4, ancho: 700, alto: 260, tam: 50 }); if (h) rayas && void 0; letrero(c, 540, 870, h ? "SKATE!" : g ? "locked" : "grip, grip, grip", h ? 150 : 116, { fondo: h ? "#bfe8ff" : g ? "#ffd23f" : "#8fe05c", k: p.rebota(p.rango(t, h ? PATIN - 0.2 : g ? CIERRA : RUEDA - 0.5, (h ? PATIN - 0.2 : g ? CIERRA : RUEDA - 0.5) + 0.2)), ang: h ? 0.05 * w : -0.03 });
  });
}
