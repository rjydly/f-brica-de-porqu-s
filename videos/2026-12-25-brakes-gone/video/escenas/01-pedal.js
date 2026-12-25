// «Your brakes just died. Never turn off the engine.» Teo al volante, el pedal se hunde; la mano se le va a la llave, que sonríe; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, alVolante, letrero, llave, prohibido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MUERE = f.en("died"), NUNCA = f.en("never"), MOTOR = f.en("engine");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, NUNCA - 0.3, NUNCA + 0.3)), w = Math.sin(t * 17);
  p.pantalla(c, { x: 540 + 5 * w, y: 1200 + 6 * Math.sin(t * 23), zoom: p.recorrido([[0, 1.14], [MUERE, 1.02], [NUNCA, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    alVolante(c, TEO, t, { vx: t * 1500, giro: 0.12 * Math.sin(t * 5), cara: t > MUERE - 0.1 ? "grito" : "susto", mira: u > 0.3 ? 0.8 : 0.4 * Math.sin(t * 6), op: { miraY: u > 0.3 ? 0.7 : 0, ...(u > 0 ? { manoD: [p.mezcla(700, 770, u), p.mezcla(1815, 1720, u)] } : {}) } }); llave(c, 860, 1790 + 5 * w, 0.82, 0.12 * Math.sin(t * 6), t, { boca: "risa", mira: -0.7 }); if (t < NUNCA - 0.1) letrero(c, 540, 870, "BRAKES: 0%", 116, { fondo: "#ff3b4e", color: "#fff", k: t < 0.05 ? 1 : 1 + 0.06 * Math.sin(t * 14), ang: -0.03 }); prohibido(c, 860, 1800, 170, t > MOTOR - 0.3 ? p.rebota(p.rango(t, MOTOR - 0.3, MOTOR - 0.08)) : 0);
  });
}
