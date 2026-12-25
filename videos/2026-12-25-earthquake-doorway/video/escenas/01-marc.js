// «The ground is shaking. Never stand in the doorway.» Tiembla todo; Bruno sale disparado hacia el marco, que se relame; cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, cascotes, gente, marco, polvo, prohibido, sombra, temblor } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, TIEMBLA = f.en("shaking"), NUNCA = f.en("never"), MARCO = f.en("doorway");
export function pinta(c, t) {
  const [a, b] = temblor(t, t < 0.1 ? 0.3 : 1), u = p.suaviza(p.rango(t, TIEMBLA - 0.1, NUNCA)), x = p.mezcla(250, 740, u);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[0, 1.1], [TIEMBLA, 1], [NUNCA, 1.05], [f.hasta + 0.4, 1]])(t) }, () => {
    casa(c, t, { lampara: 0 }); marco(c, 740, 1910, 1.08, t, { mira: u < 0.9 ? -0.8 : 0, boca: "feliz" }); sombra(c, x, 1956, 170); if (u > 0 && u < 1) polvo(c, x - 100, 1950, 180, u, { dir: -1 }); gente(c, BRUNO, { x, suelo: 1950, alto: 840, pose: u > 0 && u < 1 ? "corre" : u >= 1 ? "arriba" : "tiembla", ritmo: 1.4, cara: u >= 1 ? "contento" : "grito", mira: u >= 1 ? -0.3 : 0.9, t }); cascotes(c, t, 9); prohibido(c, 740, 1450, 290, t > MARCO - 0.15 ? p.rebota(p.rango(t, MARCO - 0.15, MARCO + 0.02)) : 0);
  });
}
