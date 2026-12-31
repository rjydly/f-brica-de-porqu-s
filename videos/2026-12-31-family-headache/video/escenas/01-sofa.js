// «Your whole family has a headache. Never go to sleep.» Los tres en el sofá, bajo la manta, con la mano en la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, salo, sofaL, manta, gas, mal, texto, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FAM = f.en("family"), MAL = f.en("headache"), MAI = f.en("Never"), SON = f.en("sleep");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    salo(c, t); sofaL(c); const n = t > MAI - 0.05; [[PARE, 250, 900, 0], [PETIT, 545, 720, 1], [JO, 840, 860, 2]].forEach(([Q, x, H, i]) => { const h = gente(c, Q, { x, suelo: 2230 + (i === 1 ? -60 : 0), alto: H, pose: i === 1 ? "quieto" : "cabeza", cara: n ? (i === 2 ? "susto" : "dormido") : "dolor", mira: i === 2 && n ? -0.8 : 0, giro: 0.03 * Math.sin(t * 1.8 + i), t: t + i }); if (h.cabeza && !(n && i !== 2)) mal(c, h.cabeza[0], h.cabeza[1], t + i); if (n && i !== 2) for (let j = 0; j < 2; j++) { const q = (t * 0.6 + j / 2 + i * 0.3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, x + 90 + 50 * q, h.cabeza[1] - 100 - 130 * q, "z", 60 + 40 * q, { color: "#fff", contorno: "#1f1b3d" }); c.globalAlpha = 1; } }); manta(c, 1790, t); gas(c, t, 0.13); letrero(c, 540, 850, n ? "DON'T fall asleep" : "ALL of you?", n ? 106 : 140, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI : 0.12), ang: -0.03 });
  });
}
