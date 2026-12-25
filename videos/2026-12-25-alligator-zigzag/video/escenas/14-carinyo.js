// «Send this to the friend who would try to pet it.» Lola le rasca la cabeza al caimán; él, desconcertado, mueve la cola; ella, corazones; Bruno, detrás, se tapa la cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, LOLA, bocadillo, caiman, corazones, gente, pantano, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGO = f.en("friend"), CARICIA = f.en("pet");
export function pinta(c, t) {
  const w = Math.sin(t * 8), k = t > CARICIA - 0.4;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [AMIGO, 1.05], [CARICIA, 1.02], [f.hasta + 0.6, 1.14]])(t) }, () => {
    pantano(c, t); gente(c, BRU, { x: 170, suelo: 1830, alto: 560, pose: "cabeza", cara: "grito", mira: 0.8, giro: 0.02 * w, t }); sombra(c, 300, 2030, 380); sombra(c, 830, 2010, 160); gente(c, LOLA, { x: 850, suelo: 2004, alto: 860, pose: "quieto", cara: "contento", mira: -0.8, miraY: 0.3, giro: -0.06 + 0.02 * w, t, manoI: [640 + 20 * w, 1660] }); caiman(c, 330, 2020, 1.02, t, { abre: 0.04, cejas: -0.9, mira: 0.9, miraY: -0.5, cierra: k && Math.sin(t * 3) > 0.3 ? 1 : 0 }); if (k) corazones(c, 700, 1230, t, { n: 6, ancho: 460, alto: 240, tam: 54 }); bocadillo(c, 550, 880, "who's a good boy?", 84, p.rebota(p.rango(t, AMIGO + 0.15, AMIGO + 0.35)), { ang: -0.02, lado: 1 });
  });
}
