// «Why does everyone laugh at your boss’s terrible jokes?» El jefe, con corona y micrófono; la oficina entera, botando de risa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, JEFE, KEVIN, LOLA, NORA, corbata, corona, gente, jajas, micro, oficina, rie, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, RIE = f.en("laugh"), MALOS = f.en("terrible");
export function pinta(c, t) {
  const k = t > 0.02 ? 1 : 1, [dx, dy] = tiembla(t, RIE, 0.5, 16), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[0, 1.08], [RIE, 1.04], [MALOS, 1.02], [f.hasta + 0.4, 1.08]])(t) }, () => {
    oficina(c, t); e.objeto(c, (c) => e.caja(c, 250, 1660, 580, 260, 26, "#ff9a3d")); const r = gente(c, JEFE, { x: 540, suelo: 1690, alto: 800, pose: "quieto", cara: "contento", mira: 0.4 * w, giro: 0.04 * w, t, manoI: [470, 1325], manoD: [780, 1270 + 24 * w] }); corbata(c, r, t); micro(c, r.manoI[0] + 4, r.manoI[1] - 20, 0.2); corona(c, r, t, k); jajas(c, 540, 1500, t, { n: 7, ancho: 1000, alto: 420, tam: 96 }); [[NORA, 140], [KEVIN, 400], [LOLA, 670], [IRIS, 940]].forEach(([Q, x], i) => rie(c, Q, x, 2070, 640, t, i)); void sombra;
  });
}
