// «Why do you always find the perfect comeback three hours later?» Bruno, en la ducha, con gorro de espuma, señala con el dedo a un champú aterrorizado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bano, ducha, BRB, xampu, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SEMPRE = f.en("always"), REPLICA = f.en("comeback"), TRES = f.en("three");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [SEMPRE, 1.0], [REPLICA, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    bano(c, t); const k = Math.max(0, Math.sin(t * 5)); ducha(c, 370, 1760, t, { cara: "enfado", mira: 0.9, op: { quien: BRB, manoD: [630 + 30 * k, 1500 - 20 * k], manoI: [150, 1600 + 20 * w] } }); e.objeto(c, (c) => e.caja(c, 760, 1700, 500, 44, 14, "#fff")); xampu(c, 920, 1700, 0.82, t, { mira: -0.9, manos: [[-190, -430 + 20 * w], [190, -430 - 20 * w]], ang: 0.03 * Math.sin(t * 40) }); const n = t > TRES - 0.15; letrero(c, 540, 860, n ? "3 HOURS later" : "HA! And ANOTHER thing", n ? 128 : 84, { fondo: n ? "#ffd23f" : "#fff", k: n ? entra(t, TRES - 0.15) : entra(t, 0.05), ang: -0.03 });
  });
}
