// «She doesn't even ask.» Mamá la abraza y no la suelta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, MARE, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "she@17", DEMANA = f.en("ask");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc49a", "#ffba8c", 2080, "#c97a5a"); const u = p.llega(p.rango(t, f.desde - 0.1, f.desde + 0.35)), b = 0.03 * Math.sin(t * 2.4), d = p.mezcla(240, 150, u); sombra(c, 540, 2130, 300); gente(c, JO, { x: 540 - d, suelo: 2120, alto: 940, pose: "quieto", cara: u > 0.7 ? "feliz" : "susto", mira: 0.7, giro: 0.05 * u + b, t, manoD: [540 + 40, 1770] }); gente(c, MARE, { x: 540 + d, suelo: 2124, alto: 960, pose: "quieto", cara: "contento", mira: -0.7, giro: -0.05 * u + b, t: t + 1, manoI: [540 - 150 * u, 1690] }); corazones(c, 540, 1240, t, { n: 7, ancho: 420, alto: 260 }); letrero(c, 540, 850, "she DOESN'T ask", 106, { fondo: "#ff9ec2", k: entra(t, DEMANA - 0.35), ang: -0.03 });
  });
}
