// «The sun just went out. And you won't notice for eight minutes.» Lola toma el sol; el Sol se apaga como una bombilla, pero la playa sigue iluminada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOLA2, mar, estrelles, solet, ulleres, sombra, texto, estallido, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FORA = f.en("out"), VUIT = f.en("eight"), MINUTS = f.en("minutes");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [FORA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const off = t > FORA + 0.05; if (t < f.en("and") - 0.05) { c.fillStyle = "#15153a"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t); const s = off ? 1 - 0.04 * p.latido(t, FORA + 0.05, 0.3) : 1 + 0.02 * w; solet(c, 540, 1520, 300 * s, off ? 0 : t * 2, { ences: off ? 0 : 1 }); estallido(c, 540, 1520, 560, p.rango(t, FORA, FORA + 0.4)); e.objeto(c, (c) => e.bola(c, 900, 1980 + 10 * w, 62, "#3f8fd8")); c.fillStyle = "#6cc26a"; p.ovalo(c, 886, 1972 + 10 * w, 26, 18, 0.4); c.fill(); if (off) for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1; c.fillStyle = "rgba(120,118,160," + 0.55 * (1 - q) + ")"; p.circulo(c, 540 + 60 * Math.sin(q * 5 + i * 2), 1260 - 200 * q, 34 + 70 * q); c.fill(); } letrero(c, 540, 850, off ? "OUT" : "the SUN", 170, { fondo: off ? "#ffd23f" : "#fff", k: entra(t, off ? FORA + 0.05 : 0.05), ang: -0.03 }); return; } mar(c, t); solet(c, 790, 1140, 130, t); sombra(c, 330, 2110, 200); const r2 = gente(c, LOLA2, { x: 330, suelo: 2100 - 12 * Math.abs(Math.sin(t * 5)), alto: 940, pose: "jarras", cara: "contento", mira: 0.3, giro: 0.02 * w, t }); ulleres(c, r2); if (t > VUIT - 0.2) { const k = entra(t, VUIT - 0.2); c.save(); c.translate(790, 1620); c.scale(k, k); e.objeto(c, (c) => { e.bola(c, 0, 0, 190, "#fff"); }); c.fillStyle = "#ff5c5c"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 150, -1.57, -1.57 + 0.84 * p.rango(t, VUIT, MINUTS + 0.3)); c.closePath(); c.fill(); texto(c, 0, 60, "8:00", 110); c.restore(); } letrero(c, 540, 850, t > VUIT - 0.2 ? "8 MINUTES" : "what a day!", t > VUIT - 0.2 ? 146 : 120, { fondo: t > VUIT - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > VUIT - 0.2 ? VUIT - 0.1 : f.en("and") + 0.05), ang: -0.03 });
  });
}
