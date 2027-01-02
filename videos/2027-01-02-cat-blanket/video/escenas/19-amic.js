// «Send this to the friend who says they don't even like cats.» Samir en el sofá, muy serio, cubierto de gatos; al final, sonríe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, GRIS, NEGRE, gatet, gatJau, sofa, sofaD, corazones, rot, SAMIR } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", AMIC = f.en("friend"), NI = f.en("even"), AGRADA = f.en("like");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [AGRADA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc9d8", "#ffbfd0", 1980, "#c98a9c"); const m = t > AGRADA + 0.35; sofa(c, 540, 2130, 1.15); const h = gente(c, SAMIR, { x: 540, suelo: 2270, alto: 1080, pose: "quieto", cara: m ? "contento" : "enfado", mira: m ? 0 : 0.25 * Math.sin(t * 1.5), t, manoI: [420, 1950], manoD: [660, 1950] }); sofaD(c, 540, 2170, 1.15); const [x, y] = h.cabeza, R = h.radio;
    gatJau(c, 540, 1990, 0.72, t, { ...NEGRE, boca: "feliz" }); gatet(c, 160, 1760, 0.78, t, { mira: 0.7, boca: "feliz" }); gatet(c, 925, 1760, 0.8, t, { ...GRIS, mira: -0.7, boca: "raya", cejas: 0.4 }); gatJau(c, x, y - R * 0.84, 0.62, t, { cierra: t > NI ? 1 : 0 }); if (m) corazones(c, 540, 1380, t, { n: 6, ancho: 900, alto: 300, desde: AGRADA }); rot(c, t, [[AMIC - 0.1, "that FRIEND"], [NI - 0.15, "\"I don't LIKE cats\"", "#ffd23f"]]);
  });
}
