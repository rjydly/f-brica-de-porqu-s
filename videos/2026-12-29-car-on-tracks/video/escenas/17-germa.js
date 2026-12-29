// «You can buy another car. Not another brother. Even if he's still asking about the cake.» El pequeño tira de la manga de Teo y piensa en el pastel.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, camp, pastis, sombra, corazones, letrero, TEO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "you@17", COTXE = f.en("car"), ALTRE = f.en("brother"), PASTIS = f.en("cake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ALTRE, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); const n = t > PASTIS - 0.9; sombra(c, 320, 2086, 190); sombra(c, 700, 2096, 140); const h = 14 * Math.sin(t * 13) * (n ? 1 : 0); gente(c, TEO, { x: 320, suelo: 2080, alto: 1040, pose: "quieto", cara: n ? "duda" : "contento", mira: 0.8, miraY: 0.3, giro: 0.01 * h * 0.2, t, manoD: n ? undefined : [510, 1720 + 6 * w] }); gente(c, PETIT, { x: 700, suelo: 2090, alto: 730, pose: "quieto", cara: n ? "triste" : "contento", mira: -0.8, miraY: -0.5, t, manoI: n ? [560 + h, 1830] : [530, 1740 + 6 * w] }); if (n) { const k = entra(t, PASTIS - 0.7); for (const [x, y, R] of [[770, 1290, 16], [800, 1235, 26]]) { c.fillStyle = "#fff"; p.circulo(c, x, y, R * k); c.fill(); } c.save(); c.translate(820, 1060 + 6 * w); c.scale(k, k); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 0, 0, 190, 150), "#fff")); pastis(c, 0, 100, 0.8, t); c.restore(); } else corazones(c, 520, 1450, t); const i = n ? 2 : t > f.en("not") - 0.05 ? 1 : 0; letrero(c, n ? 400 : 540, 850, ["new car: fine", "new brother: NO", "the CAKE?"][i], [120, 108, 116][i], { fondo: ["#fff", "#ffd23f", "#ff9ec2"][i], k: entra(t, [COTXE - 0.15, ALTRE - 0.2, PASTIS - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
