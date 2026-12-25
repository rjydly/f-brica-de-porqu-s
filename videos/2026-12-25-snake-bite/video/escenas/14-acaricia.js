// «Send this to the friend who’d try to pet it.» Bruno, con corazones, alarga la mano hacia una cascabel que no se lo puede creer.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, bocadillo, campo, corazones, gente, serpiente, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", QUIEN = f.en("who'd"), ACARICIA = f.en("pet");
export function pinta(c, t) {
  const w = Math.sin(t * 7), u = p.suaviza(p.rango(t, QUIEN, ACARICIA)), n = t > ACARICIA - 0.05;
  p.pantalla(c, { x: 540, y: p.mezcla(1150, 1230, u), zoom: p.recorrido([[f.desde, 1.04], [ACARICIA, 1.14], [f.hasta + 0.6, 1.24]])(t) }, () => {
    campo(c, t); corazones(c, 300, 1220, t, { n: 5, ancho: 320, alto: 380 }); sombra(c, 300, 1976, 200); serpiente(c, 820, 2010, 1.05, t, { mira: -1, boca: n ? "o" : "raya", cejas: n ? -0.4 : 1, alto: 380 - 60 * u, largo: 420, lengua: n ? 0 : 1 }); const x = 300 + 60 * u; gente(c, BRUNO, { x, suelo: 1970, alto: 1000, pose: "agachado", cara: "contento", mira: 1, giro: 0.05 * w, t, manoD: [p.mezcla(x + 160, x + 260, u), p.mezcla(1700, 1530, u) + (n ? 16 * Math.sin(t * 16) : 0)] }); if (n) bocadillo(c, 400, 920, "Good boy!", 96, p.rebota(p.rango(t, ACARICIA, ACARICIA + 0.18)), { lado: -1, ang: -0.03 });
  });
}
