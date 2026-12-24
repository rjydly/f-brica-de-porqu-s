// «Send this to the friend who never asks for anything. Because they should.» Nora, encogida en un rincón, a medio levantar la mano; las letras de BECAUSE, con patas, la empujan hasta el foco y levanta el brazo del todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, confeti, estallido, gente, ojos, polvo, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", NUNCA = f.en("never"), PORQUE = f.en("because"), DEBE = f.en("should");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PORQUE - 0.1, DEBE)), w = Math.sin(t * 6), k = t > DEBE - 0.05, x = p.mezcla(330, 640, u), en = p.suaviza(p.rango(t, NUNCA, PORQUE - 0.1)), bx = p.mezcla(-420, x - 330, en), anda = u > 0 && u < 1;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.16], [NUNCA, 1.08], [PORQUE, 1], [f.hasta + 0.6, 1.12]])(t) }, () => {
    rayos(c, t, p.mezclaColor("#4a5290", "#ffb347", u), p.mezclaColor("#525a9a", "#ffc466", u)); c.fillStyle = p.mezclaColor("#2f3566", "#d9803c", u); c.fillRect(-900, 1850, 2900, 1300); sombra(c, x, 1956, 180); gente(c, NORA, { x, suelo: 1950 - (k ? 60 * Math.abs(Math.sin((t - DEBE) * 7)) : 0), alto: p.mezcla(860, 960, u), pose: k ? "arriba" : anda ? "camina" : "tiembla", cara: k ? "feliz" : anda ? "susto" : "preocupado", mira: anda ? -0.6 : 0.6 * w, giro: anda ? 0.12 : 0.03 * w, t, ...(!k && !anda ? { manoD: [x + 130, 1560 + 26 * Math.sin(t * 3)] } : {}) }); if (anda) polvo(c, bx - 100, 1950, 200, (t * 2.6) % 1, { dir: -1 }); if (en > 0) { c.save(); c.translate(bx, 1700 + 10 * Math.abs(Math.sin(t * 11))); c.rotate(-Math.PI / 2 * 0 + 0.06 * (anda ? 1 : 0)); e.objeto(c, (c) => { for (const q of [-90, 90]) tira(c, [q, 90, q + 40 * Math.sin(t * 13 + q), 240], 26, "#ff5c6c"); if (u > 0 && !k) tira(c, [150, 0, 200, -20, 240, 10], 26, "#ff5c6c"); e.caja(c, -190, -110, 380, 220, 50, "#ff5c6c"); ojos(c, 60, -160, 0.95, t, { boca: null, mira: 0.8 }); }); texto(c, 0, 14, "BECAUSE", 76, { color: "#fff" }); c.restore(); } if (k) { estallido(c, x, 1250, 620, p.rango(t, DEBE - 0.05, DEBE + 0.15), "#fff"); confeti(c, 540, 1000, 560, t, DEBE); }
  });
}
