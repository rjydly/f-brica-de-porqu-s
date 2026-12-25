// «An angry moose is charging at you. Never stand still.» El alce, enorme, embiste entre la nieve; Iris, clavada con la nieve hasta los tobillos; cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, copos, gente, nevado, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CARGA = f.en("charging"), NUNCA = f.en("never"), QUIETA = f.en("still");
export function pinta(c, t) {
  const u = p.rango(t, 0, f.hasta), x = p.mezcla(120, 330, u);
  p.pantalla(c, { x: 540 + 7 * Math.sin(t * 44) * (t < f.hasta ? 1 : 0), y: 1180 + 5 * Math.sin(t * 38), zoom: p.recorrido([[0, 1.12], [CARGA, 1], [NUNCA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nevado(c, t); sombra(c, x, 2006, 330); polvo(c, x - 330, 1990, 260, (t * 2.4) % 1, { dir: -1, color: "#fff" }); alce(c, x, 2000, p.mezcla(0.8, 0.95, u), t, { corre: 1, baja: 0.45, vapor: 1, abre: 0.5 }); sombra(c, 890, 2036, 130); gente(c, IRIS, { x: 890, suelo: 2030, alto: 720, pose: t < 0.35 ? "quieto" : "tiembla", cara: "grito", mira: -0.9, t }); copos(c, t, 26, 200); prohibido(c, 880, 1790, 210, t > QUIETA - 0.12 ? p.rebota(p.rango(t, QUIETA - 0.12, QUIETA + 0.05)) : 0);
  });
}
