// «And fire is fast. In thirty seconds, a tiny flame can turn into a big one.» Una llamita con chupete; el cronómetro corre hasta 30 y a cada salto crece, hasta que no cabe en la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, llama, rayos, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", TREINTA = f.en("thirty"), TURN = f.en("turn"), GRANDE = f.en("big");
export function pinta(c, t) {
  const n = Math.round(30 * p.rango(t, TREINTA - 0.1, GRANDE)), T = [TURN - 0.35, TURN, GRANDE - 0.35, GRANDE], s = 0.42 + T.reduce((q, x, i) => q + [0.2, 0.28, 0.42, 0.72][i] * (t > x ? p.rebota(p.rango(t, x, x + 0.2)) : 0), 0), g = t > GRANDE, [a, b] = tiembla(t, GRANDE, 0.5, 34);
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1.24], [TREINTA, 1.06], [GRANDE, 1], [f.hasta + 0.5, 1.08]])(t) }, () => {
    rayos(c, t, "#7a2a4a", "#873254"); c.fillStyle = "#5a1f38"; c.fillRect(-900, 1780, 2900, 1400); sombra(c, 540, 1840, 220 * s); llama(c, 540, 1840, s, t, { chupete: s < 0.55 ? 1 : 0, boca: "risa", cejas: g ? 1 : 0, mira: g ? 0 : Math.sin(t * 4) }); T.forEach((x) => estallido(c, 540, 1840 - 300 * s, 380 * s, p.rango(t, x, x + 0.2), "#ffe27a")); if (t > TREINTA - 0.1) { const y = 760, k = p.rebota(p.rango(t, TREINTA - 0.1, TREINTA + 0.12)), x = 540; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(k, k); e.caja(c, -210, -100, 420, 200, 50, "#1f1b3d"); c.restore(); }); texto(c, x, y + 6, `0:${String(n).padStart(2, "0")}`, 150, { color: n > 24 ? "#ff5c6c" : "#7dffb0", k }); }
  });
}
