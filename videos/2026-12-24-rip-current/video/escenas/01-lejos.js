// «You are in the sea, and the beach is getting smaller. Never swim straight back to it.» Teo delante y la playa encogiéndose; la flecha recta a la orilla, prohibida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, MAR, MAR2, MAR3, agua, brillos, camino, enAgua, playa, prohibido, salpica } from "../comun.js";
export const empieza = 0;
const f1 = voz.frase(1), f2 = voz.frase(2);
export const NUNCA = f2.en("never"), GIRA = NUNCA - 0.15, FLECHA = NUNCA + 0.1, CRUZ = f2.en("straight");
export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t });
  const k = p.recorrido([[0, 1.05], [f1.hasta, 0.34], [f2.hasta + 0.5, 0.3]])(t), y = p.recorrido([[0, 905], [f1.hasta, 800], [f2.hasta + 0.5, 795]])(t);
  const lado = p.suaviza(p.rango(t, NUNCA - 0.25, NUNCA + 0.3)), px = 540 + 250 * lado, tx = 540 - 190 * lado;
  playa(c, px, y, k, t);
  agua(c, y - 6, t, { color: MAR3, amp: 5, cresta: false }); agua(c, y + 70, t, { color: MAR2, amp: 9, v: 2 }); agua(c, y + 250, t, { color: MAR, amp: 16, v: 2.4, fase: 1 });
  brillos(c, y + 60, 1900, t, { n: 18, dir: -3 });
  // el agua corre hacia nosotros
  camino(c, [[px, 1330], [px, y + 60]], p.llega(p.rango(t, FLECHA, FLECHA + 0.4)), "#ffc93c", { g: 34, punta: 70 });
  const vuelta = t > GIRA;
  enAgua(c, t, { x: tx, y: 1510, alto: p.mezcla(1180, 1080, lado), hundido: 0.44, quien: TEO, pose: "nada", cara: vuelta ? (t > CRUZ ? "preocupado" : "duda") : t < 0.5 ? "normal" : "susto", mira: vuelta ? 0.6 : -0.5 + 0.5 * Math.sin(t * 2), miraY: vuelta ? -0.8 : 0 });
  salpica(c, tx - 210, 1500, 120, t); salpica(c, tx + 210, 1500, 120, t + 0.4, { semilla: 3 });
  prohibido(c, px, 1090, 150, p.rebota(p.rango(t, CRUZ, CRUZ + 0.28)));
}
