// «A car is just thin metal and glass. Radiation goes right through it.» Lola dentro del coche; las ondas de radiación lo atraviesan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, coche, LOL, sombra, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "a@3", METALL = f.en("metal"), RADIACIO = f.en("radiation"), TRAVES = f.en("through");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [RADIACIO, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const g = t > RADIACIO - 0.35; fondo(c, "#8f86d8", "#877dd0", 1930, "#5f588f"); sombra(c, 540, 1960, 440); coche(c, 540, 1950, 1.2, t, { boca: g ? "o" : "feliz", cejas: g ? -0.8 : 0, mira: g ? -0.8 : 0, ang: g ? 0.012 * Math.sin(t * 40) : 0, dentro: (c) => gente(c, LOL, { x: -10, suelo: 38, alto: 405, cara: g ? "preocupado" : "normal", mira: -0.6, t }) }); if (!g) { const u = entra(t, METALL - 0.1); for (const d of [0, 1]) { c.strokeStyle = "rgba(255,255,255," + 0.8 * u + ")"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(430 + d * 60 + 20 * w, 1500); c.lineTo(370 + d * 60 + 20 * w, 1640); c.stroke(); } } else for (let i = 0; i < 6; i++) { const q = (t * 0.7 + i / 6) % 1, X = -260 + 1600 * q, Y = 1290 + i * 105; c.strokeStyle = "#1f1b3d"; for (const [col, W] of [["#1f1b3d", 34], ["#c5e84a", 18]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); for (let j = 0; j < 9; j++) { const a = X + j * 24, bb = Y + 24 * Math.sin(j * 0.9 + t * 8); j ? c.lineTo(a, bb) : c.moveTo(a, bb); } c.stroke(); } } letrero(c, 540, 860, g ? "goes right through" : "thin metal", 94, { fondo: g ? "#c5e84a" : "#fff", k: entra(t, g ? TRAVES - 0.35 : METALL - 0.2), ang: -0.03 });
  });
}
