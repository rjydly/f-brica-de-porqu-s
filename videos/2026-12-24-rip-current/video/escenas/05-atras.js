// «So you swim, and you swim, and you are still going backwards.» Teo nada hacia la playa con todas sus fuerzas y la playa se aleja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { MAR, MAR2, MAR3, TEO, agua, brillos, enAgua, playa, salpica } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", NADA = [f.en("swim"), f.en("swim", 2)], VA = f.en("backwards");
export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t });
  const k = p.recorrido([[f.desde, 0.62], [NADA[1], 0.52], [f.hasta + 0.2, 0.2]])(t), px = p.recorrido([[f.desde, 300], [f.hasta + 0.2, 190]])(t);
  playa(c, px, 850, k, t, { pose: t > VA ? "saluda" : "quieto" });
  agua(c, 842, t, { color: MAR3, amp: 6 }); agua(c, 930, t, { color: MAR2, amp: 12, v: 3 }); agua(c, 1110, t, { color: MAR, amp: 18, v: 4, fase: 2 });
  brillos(c, 950, 1900, t, { n: 20, dir: 6 });
  const br = p.latido(t, NADA[0] + 0.15, 0.25) + p.latido(t, NADA[1] + 0.15, 0.25), x = p.recorrido([[f.desde, 560], [NADA[0] + 0.3, 520], [NADA[1] + 0.3, 540], [f.hasta + 0.3, 800]])(t) - 40 * br;
  enAgua(c, t, { x, y: 1370, alto: 1120, quien: TEO, pose: "nada", cara: t < VA ? "enfado" : "preocupado", mira: -1, ritmo: 2, sudor: true });
  salpica(c, x - 270, 1370, 170, t * 1.5); salpica(c, x + 250, 1370, 150, t * 1.5 + 0.4, { semilla: 4 });
}
