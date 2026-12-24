// «To you, a snack. To the other bees, it means, sting right here.» Bruno huele, feliz, con un plátano en la mano; las gafas de la abeja: la misma escena con una diana en el trasero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, campo, estallido, gente, nube, rayos, tiembla } from "../comun.js";
import { platano } from "./07-platano.js";
const f = voz.frase(8);
export const empieza = "to@8", OTRAS = f.en("other"), AQUI = f.en("here");
export function pinta(c, t) {
  const n = t > OTRAS - 0.15, w = Math.sin(t * 7), r = 210 + 20 * Math.sin(t * 9), [a, b] = tiembla(t, AQUI, 0.4, 22);
  p.pantalla(c, { x: 540 + a, y: 1110 + b, zoom: n ? p.recorrido([[OTRAS - 0.15, 1.02], [AQUI, 1.18], [f.hasta + 0.4, 1.36]])(t) : p.recorrido([[f.desde, 1.04], [OTRAS, 1.14]])(t) }, () => {
    if (!n) { rayos(c, t, "#ffb84d", "#ffc466"); const r = gente(c, BRUNO, { x: 500, suelo: 1980, alto: 1040, pose: "quieto", cara: "contento", mira: 1, giro: 0.06 * w, t, manoD: [760, 1460] }); platano(c, r.manoD[0] + 30, r.manoD[1] - 90, 0.8, t, { boca: "o", ang: 0.12 * w }); e.objeto(c, (c) => e.bola(c, r.manoD[0], r.manoD[1], 40, "#ffd2b0")); return; }
    c.fillStyle = "#5a1f3a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#6b2846"; for (let i = 0; i < 12; i++) { c.save(); c.translate(540, 1420); c.rotate(i * 0.5236 + t * 0.4); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2200, 0, 0.26); c.closePath(); c.fill(); c.restore(); } gente(c, { ...BRUNO }, { x: 560, suelo: 1960, alto: 1080, pose: "corre", ritmo: 0.7, cara: "susto", mira: 1, t, tinte: ["#ff5c9c", 0.35] }); e.objeto(c, (c) => { for (const [q, col] of [[1, "#ff3b4e"], [0.72, "#fff"], [0.46, "#ff3b4e"], [0.2, "#fff"]]) e.bola(c, 500, 1560, r * q, col, { grosor: 8 }); }); for (let i = 0; i < 6; i++) { const g = i * 1.047 + 0.4, d = p.mezcla(620, 330, p.rango(t, OTRAS, AQUI)) + 30 * Math.sin(t * 6 + i); abeja(c, 500 + d * Math.cos(g), 1560 + d * Math.sin(g) * 0.9, 0.8, t, { dir: Math.cos(g) > 0 ? -1 : 1, fase: i, cejas: 1 }); } c.strokeStyle = "#ffe27a"; c.lineWidth = 12; const L = 330 - 70 * p.rango(t, OTRAS, AQUI); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(500, 1560, L, i * 1.571 + t + 0.2, i * 1.571 + t + 1.2); c.stroke(); } estallido(c, 500, 1560, 460, p.rango(t, AQUI, AQUI + 0.2), "#fff");
  });
}
