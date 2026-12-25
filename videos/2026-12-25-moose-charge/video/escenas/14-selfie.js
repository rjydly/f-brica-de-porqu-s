// «Send this to the friend who wanted a selfie with the moose.» Teo sonríe al móvil con el palo; el alce, detrás, entra en cuadro con la lengua fuera y resopla: el pelo de Teo vuela.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, alce, copos, estallido, gente, nevado, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", SELFIE = f.en("selfie"), ALCE = f.en("moose");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("friend"), SELFIE)), w = Math.sin(t * 5), s = t > ALCE - 0.1, q = p.rango(t, SELFIE + 0.05, SELFIE + 0.25);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.06], [SELFIE, 1], [ALCE, 1.08], [f.hasta + 0.6, 1.16]])(t) }, () => {
    nevado(c, t); alce(c, p.mezcla(-560, 60, u), 2040, 0.9, t, { cara: s ? "enfado" : "feliz", vapor: s, abre: s ? 0.5 : 0, giraY: 0.2 }); sombra(c, 700, 2086, 190); const r = gente(c, TEO, { x: 670, suelo: 2080, alto: 880, pose: "quieto", cara: s ? "grito" : "feliz", mira: s ? -0.8 : 0.5, giro: s ? 0.06 : -0.04 + 0.02 * w, t, manoD: [850, 1560] }), [x, y] = r.manoD; tira(c, [x, y + 20, x + 60, y - 230], 20, "#8a93ad"); e.objeto(c, (c) => { c.save(); c.translate(x + 66, y - 310); c.rotate(0.12 + 0.03 * w); e.caja(c, -66, -110, 132, 220, 22, "#2b2a45"); e.caja(c, -52, -94, 104, 186, 10, "#8fdcff"); ojos(c, 0, -10, 0.6, t, { boca: s ? "o" : "feliz", mira: -0.6 }); c.restore(); }); copos(c, t, 24, s ? -500 : 40); if (q > 0 && q < 1) { c.fillStyle = `rgba(255,255,255,${0.7 * (1 - q)})`; c.fillRect(-900, -900, 2900, 3700); }
  });
}
