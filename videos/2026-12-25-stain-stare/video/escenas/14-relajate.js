// «Relax. Almost nobody saw it. They’re busy with their own stain.» Bruno pasea con la mancha con gafas de sol; los demás pasan mirando su propia mancha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, SAMIR, gente, mancha, manchado, oficina, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "relax@14", NADIE = f.en("nobody"), SUYA = f.en("own");
export function pinta(c, t) {
  const w = Math.sin(t * 5), dx = (t - f.desde) * 260;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.2], [NADIE, 1.06], [SUYA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.save(); c.translate(-(dx % 560), 0); oficina(c, t); c.restore(); [[LOLA, 0, "#ffd23c"], [SAMIR, 470, "#3f7fd9"], [IRIS, 940, "#8a5230"]].forEach(([q, o, col], i) => { const x = 1300 + o - dx * 2.1 + 200, y = 1700; if (x < -300 || x > 1500) return; sombra(c, x, y + 5, 130); const r = gente(c, q, { x, suelo: y, alto: 760, pose: "camina", cara: "preocupado", mira: -0.3, miraY: 1, dir: -1, t: t + i }); e.objeto(c, (c) => { e.pieza(c, (g) => p.nube(g, r.pecho[0], r.pecho[1] + 20, 110, 70), col, { grosor: 7 }); }); }); sombra(c, 500, 1976, 200); manchado(c, BRUNO, { x: 500, suelo: 1970, alto: 1080, pose: "camina", ritmo: 0.75, cara: "listo", mira: 0.6, giro: 0.05 * w, t }, { gafas: 1, saluda: 1, s: 0.62 });
  });
}
