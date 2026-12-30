// «Send this to the friend who always says, let's get closer.» Bruno tira de Teo hacia el escenario; Teo clava los talones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, concert, espatlles, sombra, letrero, TEO, BRUNO } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", AMIC = f.en("friend"), APROP = f.en("closer");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    concert(c, t); espatlles(c, t, 1560, 0.7, 0, 9); espatlles(c, t, 1830, 0.95, 40, 8); const h = 16 * Math.sin(t * 6); sombra(c, 300, 2096, 180); sombra(c, 760, 2096, 190); gente(c, BRUNO, { x: 300 + h * 0.4, suelo: 2090, alto: 960, pose: "quieto", cara: "contento", mira: 0.2, giro: -0.12, habla: true, t, manoD: [510 + h, 1690], manoI: [90, 1500] }); gente(c, TEO, { x: 760 + h * 0.6, suelo: 2090, alto: 920, pose: "quieto", cara: "susto", mira: -0.8, giro: 0.12, t, manoI: [545 + h, 1700] }); if (t > APROP - 0.6) bocadillo(c, 330, 1070, "CLOSER!", 100, entra(t, APROP - 0.5), { lado: 1 }); letrero(c, 540, 850, "THIS friend", 134, { fondo: "#ffd23f", k: entra(t, AMIC - 0.1), ang: -0.03 });
  });
}
