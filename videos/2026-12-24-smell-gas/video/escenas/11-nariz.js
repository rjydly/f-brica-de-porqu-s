// «And here’s the strange part. After a while, you might stop smelling it.» La nariz olisquea alerta; pasan las horas en un reloj, se le caen los párpados y bosteza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gas, nariz, sombra, texto, tufo } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", RATO = f.en("after"), DEJA = f.en("stop");
export function pinta(c, t) {
  const u = p.rango(t, RATO, DEJA), bz = p.latido(t, DEJA + 0.35, 0.4), alerta = t < RATO, w = Math.sin(t * (alerta ? 14 : 4));
  p.pantalla(c, { x: 540, y: 1030, zoom: p.recorrido([[f.desde, 1.02], [RATO, 1.12], [DEJA, 1.06], [f.hasta + 0.4, 1.2]])(t) }, () => {
    c.fillStyle = "#5b4bc9"; c.fillRect(-500, -500, 2100, 2900); c.fillStyle = "rgba(255,255,255,0.07)"; c.save(); c.translate(540, 1050); c.rotate(t * 0.12); for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [200, -1700], [-200, -1700]]); c.fill(); } c.restore();
    gas(c, 230, 800, 0.62, t, { boca: "feliz", mira: 1 }); tufo(c, 540, 1000, t, { n: 7, ancho: 960, alto: 380 }); sombra(c, 540, 1500, 260);
    nariz(c, 540, 1240 + 40 * u + (alerta ? -30 * Math.abs(w) : 0), 1.25 * (1 + 0.05 * w * 0.4 + 0.08 * bz), t, { boca: t < RATO ? "raya" : bz > 0.3 ? "o" : "mal", cierra: u > 0.75 ? 1 : 0, mira: alerta ? Math.sin(t * 9) : 0, ancha: alerta ? Math.abs(w) : bz });
    const k = p.rebota(p.rango(t, RATO - 0.05, RATO + 0.2)); if (t > RATO - 0.05) { e.objeto(c, (c) => { c.save(); c.translate(850, 780); c.scale(k, k); e.bola(c, 0, 0, 132, "#ffffff"); c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; for (const [v, L, W] of [[(t - RATO) * 16, 92, 13], [(t - RATO) * 2.4, 58, 19]]) { c.save(); c.rotate(v); c.lineWidth = W; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -L); c.stroke(); c.restore(); } c.restore(); }); }
    if (t > DEJA + 0.2) for (let i = 0; i < 3; i++) { const q = ((t - DEJA) * 0.8 + i / 3) % 1; texto(c, 760 + 80 * q, 1000 - 300 * q, "z", 80 + 70 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
