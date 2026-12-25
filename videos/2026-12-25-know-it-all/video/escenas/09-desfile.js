// «Zippers. Toilets. Locks. We use them every day. And we have no idea.» La cremallera, el váter y el candado salen de uno en uno al escenario, y luego se ríen los tres de nosotros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEO, candado, cremallera, gente, rayos, texto, vater } from "../comun.js";
const f = voz.frase(9);
export const empieza = "zippers@9", T = [f.en("zippers"), f.en("toilets"), f.en("locks")], IDEA = f.en("idea"), NOSOTROS = f.en("we");
export function pinta(c, t) {
  const j = t > NOSOTROS - 0.2, i = t < T[1] - 0.12 ? 0 : t < T[2] - 0.12 ? 1 : 2, w = Math.sin(t * 7), b = Math.abs(Math.sin(t * 8));
  if (!j) { const k = p.rebota(p.rango(t, (i ? T[i] : f.desde) - 0.12, (i ? T[i] : f.desde) + 0.12)); p.pantalla(c, { x: 540, y: 1150, zoom: 1 + 0.06 * p.rango(t, T[i] - 0.1, T[i] + 0.8) }, () => { rayos(c, t, ["#ffb52e", "#4cc0e8", "#a06bff"][i], ["#ffc24d", "#5fcbef", "#ac7dff"][i], 1300); c.save(); c.translate(540, 1950); c.scale(k, k); c.rotate(0.04 * w); if (i === 0) cremallera(c, 0, -540 - 30 * b, 1.3, t, { boca: "risa", cejas: 0, abre: 0.12 + 0.1 * w }); else if (i === 1) vater(c, 0, -20 - 30 * b, 1.5, t, { tapa: b }); else candado(c, 0, -120 - 30 * b, 1.6, t, { abre: b }); c.restore(); }); return; }
  const h = t > IDEA - 0.3;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[NOSOTROS - 0.2, 1.08], [IDEA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => { rayos(c, t, "#3f9e8e", "#4aaa9a", 1250); cremallera(c, 200, 1340 - 26 * b, 0.72, t, { boca: "risa", mira: 0.6, cejas: 0, abre: 0.1 }); vater(c, 540, 1640 - 26 * Math.abs(Math.sin(t * 8 + 1)), 0.86, t, { tapa: b, miraY: 1 }); candado(c, 885, 1440 - 26 * Math.abs(Math.sin(t * 8 + 2)), 0.86, t, { mira: -0.6 }); [[TEO, 330], [LOLA, 750]].forEach(([q, x], n) => gente(c, q, { x, suelo: 2180, alto: 700, pose: h ? "piensa" : "quieto", cara: h ? "duda" : "contento", mira: n ? -0.6 : 0.6, miraY: -0.8, giro: 0.04 * w, t: t + n })); if (h) texto(c, 540, 850, "HA HA HA", 170, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, IDEA - 0.3, IDEA - 0.1)), ang: 0.04 * Math.sin(t * 14) }); });
}
