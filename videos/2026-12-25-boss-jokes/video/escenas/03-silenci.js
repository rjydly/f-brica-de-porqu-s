// «You tell the same joke on Friday. Silence. Somebody coughs.» Teo, con el micrófono y toda la ilusión; tres caras de palo; pasa una planta rodadora y el grillo toca el violín.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, KEVIN, NORA, TEO, bocadillo, gente, micro, oficina, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "you@3", VIERNES = f.en("friday"), SILENCIO = f.en("silence"), TOS = f.en("coughs");
export function pinta(c, t) {
  const n = t > SILENCIO - 0.1, w = Math.sin(t * 6), q = p.rango(t, SILENCIO, f.hasta + 0.5), x = p.mezcla(-150, 1250, q), y = 1900 - 70 * Math.abs(Math.sin(t * 5)), tos = t > f.en("somebody") + 0.25 ? p.latido((t - f.en("somebody")) % 0.36, 0.1, 0.1) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [VIERNES, 1.03], [SILENCIO - 0.1, 1.05], [SILENCIO, 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    oficina(c, t, n ? { a: "#b8c2d4", b: "#adb8cc", s: "#8490a8" } : {}); e.objeto(c, (c) => e.caja(c, 290, 1660, 500, 260, 26, "#ff9a3d")); const r = gente(c, TEO, { x: 540, suelo: 1690, alto: 840, pose: "quieto", cara: n ? (t > TOS ? "triste" : "preocupado") : "contento", mira: n ? 0.7 * Math.sin(t * 3) : 0.3, giro: n ? 0 : 0.05 * w, t, manoI: [470, 1300], ...(n ? { manoD: [650, 1500] } : { manoD: [780, 1240 + 24 * w] }) }); micro(c, r.manoI[0] + 4, r.manoI[1] - 20, 0.2); if (!n && t > VIERNES - 0.3) bocadillo(c, 590, 825, "it got mugged!", 100, p.rebota(p.rango(t, VIERNES - 0.3, VIERNES - 0.05)), { ang: -0.02 }); [[NORA, 180, "normal"], [KEVIN, 540, tos > 0.3 ? "dolor" : "normal"], [IRIS, 900, "duda"]].forEach(([Q, X, k], i) => { sombra(c, X, 2076, 130); gente(c, Q, { x: X, suelo: 2070, alto: 620, pose: i === 1 && t > f.en("somebody") + 0.2 ? "boca" : "quieto", cara: n ? k : "listo", miraY: -0.7, giro: i === 1 ? 0.14 * tos : 0.01 * Math.sin(t * 2 + i), t }); }); if (n) { c.save(); c.translate(x, y); c.rotate(t * 6); c.strokeStyle = "#1f1b3d"; for (const [col, W] of [["#1f1b3d", 17], ["#b8864a", 9]]) { c.strokeStyle = col; c.lineWidth = W; for (let i = 0; i < 5; i++) { p.ovalo(c, 0, 0, 84, 34 + i * 11, i * 0.7); c.stroke(); } } c.restore(); } void ojos; void tira;
  });
}
