// «Tapping their fingers didn’t work as well. Sorry, drummers.» Samir, batería: toca con toda el alma; la nota, tan tranquila, baila encima del bombo; se le caen las baquetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fondo, gente, letrero, nota, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "tapping@10", DEDOS = f.en("fingers"), PERDON = f.en("sorry"), BATERIAS = f.en("drummers");
export function pinta(c, t) {
  const n = t > PERDON - 0.15, u = p.rango(t, PERDON - 0.1, PERDON + 0.35), a = n ? 0 : Math.sin(t * 13), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.03], [DEDOS, 1], [PERDON, 1.08], [f.hasta + 0.4, 1.14]])(t) }, () => {
    fondo(c, "#5a3a8c", "#624096", 1880, "#3f2868"); const r = gente(c, SAMIR, { x: 540, suelo: 1950, alto: 860, pose: n ? "quieto" : "arriba", cara: n ? "triste" : "enfado", mira: n ? 0 : 0.5 * a, miraY: n ? 0.6 : 0, giro: n ? 0.02 * w : 0.05 * a, t, ...(n ? {} : { manoI: [350, 1500 - 60 * a], manoD: [730, 1500 + 60 * a] }) }); if (!n) for (const [m, q] of [[r.manoI, -1], [r.manoD, 1]]) tira(c, [m[0], m[1], m[0] + q * 90, m[1] + 70 + 40 * a * q], 18, "#ffd98a"); else for (const q of [-1, 1]) { c.save(); c.translate(540 + q * (200 + 200 * u), 1500 - 260 * Math.sin(Math.PI * u) + 420 * u); c.rotate(q * (0.5 + 5 * u)); tira(c, [-60, 0, 60, 0], 18, "#ffd98a"); c.restore(); } e.objeto(c, (c) => { for (const [x, y] of [[120, 1400], [960, 1400]]) { tira(c, [x, y, x, 1960], 16, "#aeb9cc"); e.pieza(c, (g) => p.ovalo(g, x, y + (n ? 0 : 8 * a), 130, 26, 0.08 * a), "#ffd23f"); } for (const [x, col] of [[250, "#ff5c5c"], [830, "#ff5c5c"]]) { e.caja(c, x - 110, 1640, 220, 150, 24, col); e.pieza(c, (g) => p.ovalo(g, x, 1642, 110, 26), "#fff"); tira(c, [x - 70, 1790, x - 90, 1960], 14, "#aeb9cc"); tira(c, [x + 70, 1790, x + 90, 1960], 14, "#aeb9cc"); } e.bola(c, 540, 1830, 190, "#ff5c5c"); e.bola(c, 540, 1830, 156 + (n ? 0 : 6 * a), "#fff"); }); sombra(c, 540, 2020, 300); nota(c, 540, 1800 - (n ? 20 * Math.abs(w) : 30 * Math.abs(a)), 0.62, t, { boca: "risa", cejas: 0.8, mira: 0.6 * w, ang: 0.12 * w }); if (t > BATERIAS - 0.3) letrero(c, 540, 870, "sorry", 140, { k: p.rebota(p.rango(t, BATERIAS - 0.3, BATERIAS - 0.1)), ang: -0.04 }); void ojos;
  });
}
