// «Eight exits. Only three were safe to use. So they left their bags behind.» Ocho puertas, cinco se tachan; las maletas se quedan en los asientos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, PASSA, cabina, seient, maleta, porta, exit, letrero, prohibido } from "../comun.js";
const f = voz.frase(14);
export const empieza = "eight@14", VUIT = f.en("Eight"), TRES = f.en("three"), BOSSES = f.en("bags");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("so") - 0.05; if (!n) { fondo(c, "#38327f", "#332d76", 2080, "#2a2566"); for (let i = 0; i < 8; i++) { const x = 165 + (i % 4) * 250, y = 1500 + Math.floor(i / 4) * 560, k = entra(t, VUIT - 0.1 + i * 0.05), be = i === 0 || i === 3 || i === 5, z = t > TRES - 0.35; if (k <= 0) continue; c.save(); c.translate(0, 6 * Math.sin(t * 4 + i)); porta(c, x, y, 0.6 * k, t, { oberta: z && be, foc: !be && z }); if (z && !be) prohibido(c, x, y - 220, 96, entra(t, TRES - 0.35 + i * 0.03)); if (z && be) { exit(c, x, y - 230, 0.62, entra(t, TRES - 0.1)); } c.restore(); } const z = t > TRES - 0.35; letrero(c, 540, 850, z ? "only 3 SAFE" : "8 EXITS", z ? 146 : 180, { fondo: z ? "#8fe05c" : "#fff", k: entra(t, z ? TRES - 0.15 : VUIT), ang: -0.03 }); return; } cabina(c, t, { fosc: 0.12 }); [150, 540, 930].forEach((x, i) => { seient(c, x, 2130, 1.3); maleta(c, x, 1960, 0.72, t, ["#ff5c8a", "#4c8dff", "#2fae6b"][i], 0.04 * Math.sin(t * 3 + i)); }); PASSA.forEach((Q, i) => { const u = (t - f.en("so")) * 700 - i * 270 + 420; if (u < -200 || u > 1300) return; gente(c, Q, { x: u, suelo: 2260 - 18 * Math.abs(Math.sin(t * 10 + i)), alto: 760, pose: "corre", cara: "listo", mira: 0.8, t: t + i }); }); letrero(c, 540, 850, "LEFT the bags", 122, { fondo: "#ffd23f", k: entra(t, BOSSES - 0.35), ang: 0.03 });
  });
}
