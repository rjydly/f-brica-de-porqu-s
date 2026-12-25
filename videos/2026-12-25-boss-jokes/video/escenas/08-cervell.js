// «So it’s not only acting. When you have less power, your brain wants friends. Fast.» El cerebro, con el cartel «friends?», corre desesperado detrás de una corona que se aleja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cerebro, letrero, polvo, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", PODER = f.en("power"), AMIGOS = f.en("friends"), YA = f.en("fast");
export function pinta(c, t) {
  const r = t > YA - 0.12, k = p.rebota(p.rango(t, AMIGOS - 0.3, AMIGOS)), b = (r ? 60 : 16) * Math.abs(Math.sin(t * (r ? 13 : 6))), x = r ? 400 + 30 * Math.sin(t * 9) : 430, y = 1560 - b, w = Math.sin(t * (r ? 22 : 6));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PODER, 1.03], [AMIGOS, 1], [YA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    rayos(c, t * (r ? 4 : 1), "#ffc2d6", "#ffb3cb", 1500); sombra(c, x, 1960, 260); if (r) for (let i = 0; i < 3; i++) polvo(c, 200 - i * 60, 1940, 200, (t * 2.5 + i / 3) % 1, { dir: -1, color: "#fff" }); e.objeto(c, (c) => { for (const q of [-1, 1]) { const d = r ? 90 * Math.sin(t * 20 + (q > 0 ? 3.14 : 0)) : 0; tira(c, [x + q * 90, y + 170, x + q * 90 + d * 0.5, y + 280, x + q * 94 + d, 1930 - Math.max(0, d) * 0.6], 40, "#e0708f"); e.caja(c, x + q * 94 + d - 50, 1910 - Math.max(0, d) * 0.6, 110, 52, 22, "#5a4ad0"); } }); const u = t > AMIGOS - 0.3; cerebro(c, x, y, 230, t, { boca: r ? "risa" : t > PODER - 0.2 ? "mal" : "raya", cejas: r ? -0.7 : t > PODER - 0.2 ? -0.9 : 0.2, mira: 0.7, brazos: [r ? [-1.5, 0.5 * w] : [-1.4, 0.9], u ? [1.5, -0.35] : [1.4, 0.9]] }); if (u) { c.save(); c.translate(x + 345, y - 80); c.rotate(0.08 * w); c.scale(k, k); e.objeto(c, (c) => { tira(c, [0, 0, 0, -160], 22, "#a8703c"); e.caja(c, -200, -330, 400, 180, 18, "#fff"); }); texto(c, 0, -236, "friends?", 88, { color: "#1f1b3d" }); c.restore(); } if (t < PODER + 0.3 && t > PODER - 0.2) letrero(c, 540, 880, "power: 2%", 116, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, PODER - 0.2, PODER)), ang: -0.03 });
  });
}
