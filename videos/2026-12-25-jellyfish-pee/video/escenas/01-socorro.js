// «A jellyfish just stung you. Never let your friend pee on it.» Iris sale del agua a saltos con un tentáculo en la pierna; Bruno llega corriendo, encantado de ayudar: alto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, IRIS, estallido, gente, medusa, playa, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PICA = f.en("stung"), NUNCA = f.en("never"), AMIGO = f.en("friend"), PIS = f.en("pee");
export function pinta(c, t) {
  const b = Math.abs(Math.sin(t * 7)), w = Math.sin(t * 9), u = p.suaviza(p.rango(t, NUNCA - 0.2, AMIGO + 0.2)), x = p.mezcla(1400, 790, u), ix = p.mezcla(560, 300, u);
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[0, 1.12], [PICA, 1.02], [NUNCA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    playa(c, t); medusa(c, p.mezcla(880, 960, u), 1390 + 20 * Math.sin(t * 4), 0.62, t, { boca: "risa", mira: -0.8, cejas: 0.6 }); sombra(c, ix, 1906, 180 - 50 * b); const r = gente(c, IRIS, { x: ix, suelo: 1900 - 110 * b, alto: 960, pose: "salta", cara: "grito", mira: u > 0.4 ? 1 : w, giro: 0.07 * w, t }), [X, Y] = r.pieD; for (const [q, W] of [["#1f1b3d", 46], ["#ff8fc7", 28]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(X - 60, Y - 150); c.quadraticCurveTo(X + 20, Y - 90, X + 40, Y - 160); c.moveTo(X - 50, Y - 80); c.quadraticCurveTo(X + 20, Y - 30, X + 60, Y - 100); c.quadraticCurveTo(X + 130, Y - 120, X + 150 + 20 * w, Y + 10); c.stroke(); } if (u > 0) { sombra(c, x, 1966, 170); if (u < 1) polvo(c, x + 110, 1960, 210, (t * 2.8) % 1, { color: "#f2cb82" }); gente(c, HEROE, { x, suelo: 1960, alto: 960, pose: u < 1 ? "corre" : "jarras", ritmo: 1.5, cara: t > PIS ? "contento" : "listo", mira: -1, giro: 0.04 * w, t }); } estallido(c, ix, 1500, 480, p.rango(t, PICA, PICA + 0.2), "#ffe04a"); prohibido(c, 790, 1720, 190, t > PIS - 0.05 ? p.rebota(p.rango(t, PIS - 0.05, PIS + 0.12)) : 0);
  });
}
