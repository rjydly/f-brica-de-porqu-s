// «Greg is going to wave at you. Ignore Greg.» Greg salta y saluda para que lo mires; la estrella pone los ojos en blanco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, GREG, pla, estel, sombra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "greg@4", SALUDA = f.en("wave"), IGNORA = f.en("ignore");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SALUDA, 1.04], [IGNORA - 0.1, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > IGNORA - 0.1; pla(c); const b = 90 * Math.abs(Math.sin(t * 7)); sombra(c, 720, 1984, 170 - b * 0.5); gente(c, GREG, { x: 720, suelo: 1976 - b, alto: 900, pose: n ? "cabeza" : "arriba", cara: n ? "triste" : "contento", mira: -0.8, giro: 0.08 * Math.sin(t * 7), t }); estel(c, 260, 1560, 2, t, { cara: "raya", cejas: 0.7, mira: n ? -1 : 0.9 }); if (!n) { bocadillo(c, 720, 890, "HEY! HEY!", 104, entra(t, SALUDA - 0.35) * (1 + 0.04 * w), { ang: 0.04, lado: 1 }); } else letrero(c, 540, 860, "IGNORE GREG", 126, { fondo: "#ff5c5c", color: "#fff", k: entra(t, IGNORA - 0.08), ang: -0.03 });
  });
}
