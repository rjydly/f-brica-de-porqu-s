// «Send this to the friend who always says, it's not that deep.» Lola, con botas y flotador, da un paso en un charquito... y se hunde hasta el cuello.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, cielo, letrero, LOLA } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIGO = f.en("friend"), DICE = f.en("says"), HONDO = f.en("deep");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [AMIGO, 1.05], [HONDO, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rebota(p.rango(t, HONDO - 0.05, HONDO + 0.3)), h = t > HONDO - 0.05 ? 640 * u : 0, x = p.mezcla(260, 540, p.suaviza(p.rango(t, AMIGO, DICE + 0.2))); cielo(c, t, { a: "#a9dcf7", b: "#fff" }); c.fillStyle = "#565d78"; c.fillRect(-900, 1850, 2900, 900); c.fillStyle = "#4a86c8"; p.ovalo(c, 540, 1960, 330, 66); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.stroke(); c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2860); c.ellipse(540, 1960, 326, 62, 0, 0, 3.15); c.clip(); const r = gente(c, { ...LOLA, zapatos: "#ffd23f", pantalon: "#3a68d8" }, { x, suelo: 1960 + h, alto: 940, pose: h ? "arriba" : t < DICE ? "camina" : "senala", cara: h ? "susto" : "listo", mira: h ? 0 : 0.5, giro: 0.03 * w, t }); if (h < 60) { c.lineWidth = 78; c.strokeStyle = "#1f1b3d"; p.ovalo(c, r.pecho[0], r.pecho[1] + 130, 160, 44); c.stroke(); c.lineWidth = 58; for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? "#fff" : "#ff5c5c"; c.beginPath(); c.ellipse(r.pecho[0], r.pecho[1] + 130, 160, 44, 0, i * 0.785, i * 0.785 + 0.79); c.stroke(); } } c.restore(); if (h) { for (let i = 0; i < 12; i++) { const q = p.rango(t, HONDO, HONDO + 0.6), a = -2.8 + i * 0.23; if (q < 1) { c.fillStyle = "#8fdcff"; p.circulo(c, 540 + Math.cos(a) * 460 * q, 1930 + Math.sin(a) * 560 * q + 480 * q * q, 22 * (1 - q)); c.fill(); } } c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 8; const q = (t * 1.2) % 1; c.globalAlpha = 1 - q; p.ovalo(c, 540, 1960, 120 + 190 * q, 24 + 36 * q); c.stroke(); c.globalAlpha = 1; }
    if (h) letrero(c, 540, 870, "it is that deep", 118, { fondo: "#ffd23f", k: entra(t, HONDO + 0.15), ang: -0.03 }); else if (t > DICE - 0.1) bocadillo(c, 540, 870, "it's not that deep", 100, entra(t, DICE - 0.05), { ang: 0.02 });
  });
}
