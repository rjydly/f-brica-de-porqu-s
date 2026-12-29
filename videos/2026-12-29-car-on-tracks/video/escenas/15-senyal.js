// «And if there's no train yet? Get out anyway. And look for the blue sign. It has a phone number. And it tells them exactly where you are.» Teo encuentra el cartel azul en el poste del cruce.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, camp, viaF, cotxe, barrera, blau, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", ENCARA = f.en("yet"), SURT = f.en("anyway"), BLAU = f.en("blue"), TEL = f.en("phone"), ON = f.en("exactly");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BLAU, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); const n = t > BLAU - 0.4; if (!n) { viaF(c, t); cotxe(c, 610, 1990, 0.9, { portes: t > SURT - 0.6 ? 1 : 0, fum: 1, t }); const u = p.rango(t, SURT - 0.6, SURT + 0.4); if (u > 0) { sombra(c, 420 - 230 * u, 2110, 130); gente(c, TEO, { x: 420 - 230 * u, suelo: 2104, alto: 780, pose: "corre", cara: "listo", mira: -1, t }); gente(c, PETIT, { x: 600 - 230 * u, suelo: 2116, alto: 560, pose: "corre", cara: "duda", mira: -1, t: t + 0.3 }); } } else { barrera(c, 1030, 2060, 0.8, 0, t, -1); blau(c, 665, 1330, 1.15, t); const q = t > ON - 0.2 ? 2 : t > TEL - 0.2 ? 1 : 0; if (q) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 15; c.beginPath(); p.ovalo(c, 665, q === 1 ? 1318 : 1426, 262 * entra(t, (q === 1 ? TEL : ON) - 0.15), 56); c.stroke(); } sombra(c, 200, 2096, 170); gente(c, TEO, { x: 200, suelo: 2090, alto: 900, pose: "quieto", cara: "contento", mira: 0.9, miraY: -0.5, t, manoD: [430, 1560] }); } const i = !n ? (t > SURT - 0.6 ? 1 : 0) : t > ON - 0.2 ? 4 : t > TEL - 0.2 ? 3 : 2; letrero(c, 540, 850, ["no train yet?", "OUT anyway", "the BLUE sign", "call this", "WHERE you are"][i], [120, 134, 124, 140, 116][i], { fondo: ["#fff", "#ff3b4e", "#8fc3ff", "#ffd23f", "#8fe05c"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [ENCARA - 0.2, SURT - 0.3, BLAU - 0.2, TEL - 0.15, ON - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
