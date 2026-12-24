// «And the more you fight, the deeper you go.» Teo patalea como un loco y baja a golpes; al lado, un medidor marca KNEE, THIGH, WAIST.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aro, charco, chof, hombre, playa, texto, tiembla } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", LUCHA = f.en("fight"), HONDO = f.en("deeper");
export function pinta(c, t) {
  const T = [f.desde + 0.1, LUCHA, HONDO + 0.1], n = T.filter((q) => t > q).length, h = [0, 1, 2].reduce((s, i) => s + 140 * p.llega(p.rango(t, T[i], T[i] + 0.2)), 0), w = Math.sin(t * 22), v = Math.max(...T.map((q) => p.latido(t, q + 0.1, 0.25))), [a, b] = [12 * Math.sin(t * 30) * v, 16 * v];
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[f.desde, 1.02], [HONDO, 1.14], [f.hasta + 0.5, 1.22]])(t) }, () => {
    playa(c, t, { cielo: "#ffc18a" }); charco(c, 400, 1700, 420, t, (c) => hombre(c, { x: 380 + 16 * w, suelo: 1730 + h, alto: 980, pose: "quieto", cara: "grito", giro: 0.17 * w, t, manoI: [190 + 30 * w, 1180 + h * 0.6 + 120 * Math.sin(t * 17)], manoD: [580 + 30 * w, 1180 + h * 0.6 - 120 * Math.sin(t * 17)] })); aro(c, 380, 1700, 190, t); T.forEach((q) => chof(c, 380, 1690, 330, p.rango(t, q, q + 0.6))); chof(c, 380, 1690, 210, (t * 2.4) % 1);
    ["KNEE", "THIGH", "WAIST"].forEach((s, i) => { const k = t > T[i] ? p.rebota(p.rango(t, T[i], T[i] + 0.16)) : 0; if (k > 0) { e.objeto(c, (c) => { c.save(); c.translate(815, 800 + i * 170); c.rotate(0.03 * Math.sin(t * 9 + i)); c.scale(k, k); e.caja(c, -150, -66, 300, 132, 26, ["#ffd23c", "#ff9d3c", "#ff3b4e"][i]); c.restore(); }); texto(c, 815, 806 + i * 170, s, 82, { color: "#fff", contorno: "#1f1b3d", k }); } });
  });
}
