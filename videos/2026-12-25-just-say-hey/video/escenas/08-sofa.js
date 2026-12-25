// «Yours takes one second. And they’re probably on the couch.» El «hey» cruza la pantalla en un parpadeo; Iris, en el sofá con patatas y manta, da un bote de alegría.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, corazones, gente, hey, letrero, movil, rayos, sala, sofa, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "yours@8", SEG = f.en("second"), SOFA = f.en("couch");
export function pinta(c, t) {
  const g = t > f.en("and") - 0.1, u = p.rango(t, SEG - 0.45, SEG - 0.15), T = SOFA - 0.5, h = t > T, w = Math.sin(t * 6), b = h ? 60 * Math.abs(Math.sin((t - T) * 7)) * Math.exp(-(t - T) * 1.6) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [SEG, 1], [f.en("and") - 0.1, 1.04], [SOFA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!g) { rayos(c, t, "#ffe27a", "#ffd95c", 1550); movil(c, 210, 1640, 0.66, -0.06, (c) => { texto(c, 0, 0, "you", 100, { color: "#4f8cff" }); }); movil(c, 870, 1640, 0.66 * (1 + 0.1 * Math.sin(p.rango(t, SEG - 0.15, SEG + 0.25) * 9)), 0.06, (c) => { texto(c, 0, 0, "them", 88, { color: "#ff5c8a" }); }); hey(c, p.mezcla(230, 850, u), 1640 - 260 * Math.sin(u * 3.14), 0.62 + 0.3 * Math.sin(u * 3.14), t, { alas: u > 0 && u < 1 ? 2 : 0, mira: 0.8, ang: -0.1 }); letrero(c, 540, 870, "1 second", 140, { fondo: "#8fe05c", k: p.rebota(p.rango(t, SEG - 0.4, SEG - 0.2)), ang: -0.03 }); return; } sala(c, t); sofa(c, 560, 2000, 1.02); const r = gente(c, IRI, { x: 520, suelo: 1990 - b, alto: 900, pose: "sentado", cara: h ? "contento" : "dormido", mira: h ? 0.6 : 0, giro: h ? 0.05 * w : 0.02 * w, t, manoD: [700, 1560 - b] }); movil(c, r.manoD[0] + 30, r.manoD[1] - 40, 0.36, 0.1, (c) => { if (h) hey(c, 0, 0, 0.8, t, {}); else { c.fillStyle = "#2b2a45"; c.fillRect(-200, -300, 400, 600); } }); e.objeto(c, (c) => { e.caja(c, 220, 1700, 130, 170, 14, "#ff8a3c"); e.caja(c, 220, 1740, 130, 60, 4, "#ffe27a"); for (let i = 0; i < 3; i++) e.pieza(c, (q) => p.ovalo(q, 250 + i * 36, 1696, 30, 20, i - 1), "#ffd23f"); }); if (h) corazones(c, 560, 1350, t, { n: 8, ancho: 700, alto: 340, tam: 62 }); letrero(c, 540, 915, h ? "hey you!!" : "zzz", 130, { fondo: h ? "#ff9ac6" : "#fff", k: p.rebota(p.rango(t, h ? T : f.en("and"), (h ? T : f.en("and")) + 0.2)), ang: -0.03 });
  });
}
