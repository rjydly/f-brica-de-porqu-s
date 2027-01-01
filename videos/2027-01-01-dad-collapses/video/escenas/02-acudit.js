// «It's Sunday. Pancakes. He's telling you his favorite joke. And he doesn't finish it.» Las tortitas del domingo; el padre cuenta el chiste y se para a medias.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, PARE, cuina, taulell, pila, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", DIUM = f.en("Sunday"), PANC = f.en("Pancakes"), ACUDIT = f.en("joke"), NO = f.en("doesn't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NO - 0.1; cuina(c, t, { fosc: n ? 0.25 : 0 }); const b = n ? 0 : 1; gente(c, PARE, { x: 700, suelo: 2130, alto: 1060, pose: "quieto", cara: n ? "duda" : "feliz", habla: !n && t > PANC, mira: -0.5 * b, giro: n ? 0.05 : 0.03 * Math.sin(t * 5), t, manoI: [520, 1560 - 14 * b * Math.sin(t * 6)] }); taulell(c, 2010); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 430, 1560 - 14 * b * Math.sin(t * 6), 120, 32), "#3a3a55"); }); if (!n) { const q = (t * 1.1) % 1, y = 1520 - 300 * 4 * q * (1 - q); c.save(); c.translate(430, y); c.rotate(q * 6.28); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 0, 0, 92, 24), "#efb468")); c.restore(); } else e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 430, 1552, 92, 24), "#efb468")); gente(c, FILLA, { x: 190, suelo: 2330, alto: 860, pose: "quieto", cara: n ? "duda" : "feliz", mira: 0.8, miraY: -0.4, t }); pila(c, 900, 1680, 0.8); const i = n ? 2 : t > ACUDIT - 0.4 ? 1 : 0; letrero(c, 540, 850, ["SUNDAY pancakes", "his FAVORITE joke", "..."][i], [106, 102, 230][i], { fondo: ["#ffd23f", "#fff", "#fff"][i], k: entra(t, [DIUM - 0.1, ACUDIT - 0.4, NO - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
