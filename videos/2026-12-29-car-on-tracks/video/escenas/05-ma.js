// «You grab your little brother's hand.» Teo coge de la mano a su hermano pequeño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, PX, PY, camp, viaF, trenF, sombra, estallido, letrero, TEO } from "../comun.js";
const f = voz.frase(5);
export const empieza = "you@5", AGAFA = f.en("grab"), GERMA = f.en("brother's"), MA = f.en("hand");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.2]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); viaF(c, t); trenF(c, PX, PY + 110, 0.36, t); const u = p.llega(p.rango(t, AGAFA - 0.2, MA - 0.1)); sombra(c, 330, 2110, 190); sombra(c, 790, 2110, 140); gente(c, TEO, { x: 330, suelo: 2100, alto: 1080, pose: "quieto", cara: "listo", mira: 0.9, miraY: 0.3, t, manoD: [p.mezcla(500, 580, u), p.mezcla(1880, 1720, u)] }); gente(c, PETIT, { x: 790, suelo: 2104, alto: 760, pose: "quieto", cara: u > 0.8 ? "ahogo" : "susto", mira: -0.9, miraY: -0.4, t, manoI: [p.mezcla(700, 600, u), p.mezcla(1950, 1735, u)] }); if (t > MA - 0.15) estallido(c, 590, 1728, 110, p.rango(t, MA - 0.15, MA + 0.3)); letrero(c, 540, 850, "got you", 150, { fondo: "#8fe05c", k: entra(t, MA - 0.2), ang: -0.03 });
  });
}
