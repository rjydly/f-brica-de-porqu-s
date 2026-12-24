// «And that is what beats people. Not the water. Getting tired.» Su cara de cerca y la batería que se vacía; una ola pequeña no le hace nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { MAR, MAR2, TEO, agua, brillos, enAgua } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", OLA = f.en("not"), VACIA = f.en("getting"), CERO = f.en("tired");
export function pinta(c, t) {
  e.cielo(c, { tiempo: "tarde", t });
  agua(c, 930, t, { color: MAR2, amp: 12 }); agua(c, 1080, t, { color: MAR, amp: 18, v: 2, fase: 1 }); brillos(c, 960, 1900, t);
  const baja = p.entre(t, VACIA, f.hasta + 0.4, 0, 46, p.suaviza);
  enAgua(c, t, { x: 540, y: 1440, alto: 1560, hundido: 0.5 + baja / 1500, quien: TEO, pose: t > VACIA ? ["nada", "quieto", p.suaviza(p.rango(t, VACIA, VACIA + 0.5))] : "nada", cara: t > CERO ? "dormido" : t > VACIA ? "ahogo" : t > OLA && t < OLA + 0.7 ? "duda" : "preocupado", mira: 0, sudor: true, ritmo: t > VACIA ? 1 : 1.5 });
  // «not the water»: una olita con forma de mano le da un toque y se va
  const o = p.visible(t, OLA - 0.05, VACIA - 0.1, 0.2); if (o > 0.01) agua(c, p.mezcla(1560, 1390, o), t, { color: "#7cc8ff", amp: 26, v: 4, largo: 140, opacidad: 0.85 });
  // la batería, sobre su cabeza
  const u = p.recorrido([[f.desde, 0.62], [OLA, 0.5], [VACIA, 0.4], [CERO + 0.15, 0.06]])(t), col = u > 0.45 ? "#ffc93c" : "#ff3b4e", late = u < 0.12 ? 0.5 + 0.5 * Math.sin(t * 16) : 1;
  e.objeto(c, (c) => { e.caja(c, 742, 634, 30, 62, 10, "claro"); e.caja(c, 330, 590, 416, 150, 34, "claro"); e.caja(c, 354, 614, 368, 102, 18, "#2b2f4a", { plano: true, sinBorde: true }); c.globalAlpha *= late; e.caja(c, 362, 622, Math.max(26, 352 * u), 86, 14, col, { plano: true, sinBorde: true }); });
}
