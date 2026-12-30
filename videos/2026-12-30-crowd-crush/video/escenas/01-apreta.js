// «The crowd just got too tight. Never push back.» Iris y Lola en el concierto; la gente se cierra por todos lados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, concert, espatlles, letrero, IRIS, BRUNO, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ESTRET = f.en("tight"), MAI = f.en("never"), EMPENY = f.en("push");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [MAI, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, 0, ESTRET + 0.3)), n = t > MAI - 0.1, s = 9 * Math.sin(t * 4); concert(c, t); espatlles(c, t, 1560, 0.72, s, 10); for (const [Q, x0, x1, y, H, f2] of [[SAMIR, -160, 105, 2230, 900, 1], [BRUNO, 1240, 985, 2240, 920, -1]]) gente(c, Q, { x: p.mezcla(x0, x1, u) + s, suelo: y, alto: H, pose: "quieto", cara: "preocupado", mira: 0.6 * f2, giro: 0.03 * Math.sin(t * 4) + 0.05 * u * f2, t }); gente(c, LOLA, { x: 735 + s * 1.3, suelo: 2180, alto: 880, pose: "quieto", cara: n ? "susto" : "ahogo", mira: -0.6, giro: 0.03 * Math.sin(t * 4), t }); gente(c, IRIS, { x: 385 + s * 1.3, suelo: 2190, alto: 940, pose: "quieto", cara: n ? "susto" : "ahogo", mira: 0.5, giro: 0.03 * Math.sin(t * 4), t, manoI: [300, 1840], manoD: [470, 1840] }); espatlles(c, t, 2160 + 160 * (1 - u), 1.15, -s * 1.4, 7); letrero(c, 540, 850, n ? "NEVER push back" : "too TIGHT", n ? 106 : 146, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI - 0.05 : 0.15), ang: -0.03 });
  });
}
