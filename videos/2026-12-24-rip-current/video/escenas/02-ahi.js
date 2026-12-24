// «It feels like the only thing to do. It is right there.» Desde sus ojos: la playa, su toalla y su amiga saludando, y su mano que casi llega.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { MAR, MAR2, MAR3, agua, brillos, playa } from "../comun.js";
const f = voz.frase(3);
export const empieza = "it@3", AHI = f.en("there");
export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t });
  const z = p.entre(t, f.desde, AHI + 0.4, 0.9, 1.3, p.suaviza), sube = 12 * Math.sin(t * 2.2);
  playa(c, 620, 1080 + sube, z, t, { cara: "contento" });
  agua(c, 1070 + sube, t, { color: MAR3, amp: 10, cresta: true }); agua(c, 1170 + sube, t, { color: MAR2, amp: 16, v: 2 }); agua(c, 1360 + sube, t, { color: MAR, amp: 22, v: 2.4, fase: 1 });
  brillos(c, 1180, 1900, t, { n: 14 });
  // su brazo, desde abajo, que se estira hacia ella y no llega
  const u = p.llega(p.rango(t, f.desde + 0.3, AHI + 0.2)), X = 700 - 130 * u, Y = 1560 - 250 * u + sube + 6 * Math.sin(t * 9);
  e.objeto(c, (c) => {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[X + 330, 2050], [X + 560, 2050], [X + 92, Y + 90], [X - 40, Y + 130]], 30), "#b97a50");
    e.pieza(c, (g) => p.poligonoRedondo(g, [[X + 330, 2050], [X + 600, 2050], [X + 380, Y + 300], [X + 190, Y + 390]], 30), "#ff7a3d");
    e.pieza(c, (g) => p.mano(g, X, Y + 150, 290, -0.42, { dobla: 0.1 }), "#b97a50");
  });
}
