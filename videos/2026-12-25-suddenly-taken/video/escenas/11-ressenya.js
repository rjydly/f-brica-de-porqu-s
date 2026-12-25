// «Because someone already checked you. You’re not a mystery. You have a review.» Nora lo revisa con una lupa; la caja misteriosa se abre; ficha con cinco estrellas y reseñas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, estrella5, estallido, fondo, gente, letrero, ojos, retrato, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "because@11", MIRA = f.en("checked"), MIST = f.en("mystery"), NOTA = f.en("review");
export function pinta(c, t) {
  const i = t < f.en("not") - 0.35 ? 0 : t < NOTA - 0.45 ? 1 : 2, w = Math.sin(t * 6), k = p.rebota(p.rango(t, NOTA - 0.45, NOTA - 0.2));
  p.pantalla(c, { x: 540, y: i === 1 ? 1420 : 1150, zoom: i === 1 ? 1.4 : p.recorrido([[f.desde, 1.08], [MIRA, 1], [NOTA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    if (i === 0) { fondo(c, "#ffe3a8", "#ffdb94", 1900, "#e0a55c"); sombra(c, 330, 1996, 180); gente(c, TEO, { x: 330, suelo: 1990, alto: 980, pose: "quieto", cara: "susto", mira: 0.7, giro: 0.02 * Math.sin(t * 30), t }); sombra(c, 800, 1996, 170); const r = gente(c, NORA, { x: 800, suelo: 1990, alto: 920, pose: "quieto", cara: "listo", mira: -0.8, giro: 0.05 * w, t, manoI: [610, 1560 + 40 * Math.sin(t * 4)] }), [x, y] = r.manoI; tira(c, [x, y, x - 30, y - 80], 24, "#8a5a34"); c.fillStyle = "rgba(190,235,255,0.55)"; p.circulo(c, x - 70, y - 180, 108); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 34; c.stroke(); c.strokeStyle = "#ffd23f"; c.lineWidth = 18; c.stroke(); return; }
    if (i === 1) { rayos(c, t, "#4a3f9a", "#5548a8", 1300); const s = p.rango(t, MIST - 0.05, MIST + 0.25); e.objeto(c, (c) => { c.save(); c.translate(540 + 10 * Math.sin(t * 34) * (1 - s), 1760); e.caja(c, -270, -520, 540, 520, 24, "#b48bff"); c.restore(); }); texto(c, 540, 1500, "?", 380, { color: "#ffe04a", contorno: "#1f1b3d" }); if (s > 0) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 84; c.lineCap = "round"; for (const [q, m] of [[-1, 0], [1, 0.5]]) { const g = p.rango(s, m, m + 0.5); if (g > 0) { for (const [col, L] of [["#1f1b3d", 84], ["#ff3b4e", 56]]) { c.strokeStyle = col; c.lineWidth = L; c.beginPath(); c.moveTo(540 + q * 300, 1200); c.lineTo(540 + q * 300 - q * 600 * g, 1200 + 600 * g); c.stroke(); } } } } return; }
    rayos(c, t, "#ff7aa8", "#ff8ab4", 1300); e.objeto(c, (c) => { c.save(); c.translate(540, 1330); c.scale(k, k); e.caja(c, -430, -520, 860, 1100, 40, "#fff"); c.restore(); }); if (k > 0.6) { retrato(c, 540, 1060, 0.85, TEO, t, { cara: "listo", ang: 0.02 * w }); for (let j = 0; j < 5; j++) estrella5(c, 300 + j * 120, 1370, 60, p.rebota(p.rango(t, NOTA - 0.2 + j * 0.08, NOTA + j * 0.08)), t); ["Washes dishes.", "Listens (sometimes).", "Would date again."].forEach((s, j) => texto(c, 540, 1510 + j * 115, s, 72, { color: "#1f1b3d", k: p.rango(t, NOTA + j * 0.14, NOTA + 0.1 + j * 0.14) })); }
  });
}
