// «Message one. On my way.» El globo despega del móvil como un cohete y da la vuelta a la ciudad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bocadillo, mensaje, polvo, telefono } from "../comun.js";
const f = voz.frase(3);
export const empieza = "message@3", SALE = f.en("on") - 0.05;
export function pinta(c, t) {
  const u = p.rango(t, SALE, f.hasta + 0.35), x = p.mezcla(400, 640, p.suaviza(u)), y = p.mezcla(1500, 760, p.llega(u)) , avanza = 900 * Math.max(0, t - SALE);
  p.pantalla(c, { x: 540, y: 1000, zoom: 1.03 }, () => {
    e.cielo(c, { tiempo: "atardecer", t }); for (const [v, col, h0] of [[0.35, "#b0577d", 520], [0.7, "#7a3f74", 360]]) { c.fillStyle = col; for (let i = 0; i < 14; i++) { const X = ((i * 190 - avanza * v) % 2660 + 2660) % 2660 - 500, h = h0 + ((i * 137) % 260); c.fillRect(X, 1700 - h, 170, h + 400); c.fillStyle = "rgba(255,233,168,0.8)"; for (let k = 0; k < 6; k++) if ((i + k) % 3) c.fillRect(X + 28 + (k % 2) * 66, 1740 - h + Math.floor(k / 2) * 92, 40, 50); c.fillStyle = col; } }
    if (u <= 0) telefono(c, 300, 1560, 520, 0.1 + 0.08 * Math.sin(t * 40)); else telefono(c, 300 - avanza * 0.9, 1560 + 60 * u, 520, 0.1);
    if (u > 0) { for (let i = 1; i < 9; i++) { const k = i / 9; c.save(); c.globalAlpha = 0.85 * (1 - k); c.fillStyle = i % 2 ? "#ffffff" : "#ffd9b8"; p.circulo(c, x - 120 - 420 * k, y + 110 + 380 * k + 14 * Math.sin(t * 22 + i), 34 + 60 * k); c.fill(); c.restore(); }
      e.pieza(c, (g) => { const L = 170 + 40 * Math.sin(t * 50); g.beginPath(); g.moveTo(x - 200, y + 20); g.quadraticCurveTo(x - 200 - L, y + 40, x - 170 - L, y + 120); g.quadraticCurveTo(x - 160, y + 130, x - 130, y + 70); g.closePath(); }, "#ff9f43"); }
    bocadillo(c, u > 0 ? x : 420, u > 0 ? y : 1300, "On my way!", 118, { k: p.rebota(p.rango(t, SALE - 0.12, SALE + 0.1)), ang: u > 0 ? -0.24 + 0.05 * Math.sin(t * 16) : 0 });
  });
  mensaje(c, 1, p.rebota(p.rango(t, f.desde, f.desde + 0.25)) * (1 - p.rango(t, SALE + 0.05, SALE + 0.2)), { y: 640 });
}
