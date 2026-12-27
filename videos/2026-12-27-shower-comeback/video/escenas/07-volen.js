// «Fewer words came back. And the emotional ones went missing.» Del cerebro se escapan volando las palabras con alas: LOVE, RAGE, OUCH.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, cerebro, potes, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "fewer@7", TORNEN = f.en("back"), EMOCIO = f.en("emotional"), PERDUDES = f.en("missing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [EMOCIO, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#bfe3ff", "#aedafc", 1500); const u = p.rango(t, EMOCIO - 0.3, FIN + 0.5); sombra(c, 540, 2046, 260); potes(c, 540, 2040, 1.3, t, 4); cerebro(c, 540, 1770, 250, t, { boca: "o", cejas: -0.8, mira: 0.7 * Math.sin(t * 3), miraY: -0.8, brazos: [[-1.35, -0.9 + 0.35 * w], [1.35, -0.9 - 0.35 * w]] }); [["TABLE", 0, "#fff"], ["LOVE", 1, "#ff9cc0"], ["RAGE", 1, "#ff5c5c"], ["OUCH", 1, "#ffd23f"]].forEach(([s, vola, col], i) => { const k = entra(t, f.desde + 0.1 + i * 0.12), q = vola ? p.rango(u, (i - 1) * 0.12, 0.7 + (i - 1) * 0.12) ** 2 : 0, a = i * 1.57 + t * 1.4, X = 540 + Math.cos(a) * 330 * (1 + q * 1.8), Y = 1430 + Math.sin(a) * 130 - 900 * q, al = 0.5 * Math.sin(t * 22 + i); c.save(); c.translate(X, Y); c.scale(k, k); if (vola) e.objeto(c, (c) => { for (const d of [-1, 1]) { c.save(); c.translate(d * 120, -20); c.rotate(d * (-0.5 + al)); e.pieza(c, (g) => p.ovalo(g, d * 60, -20, 80, 36), "#fff"); c.restore(); } }); letrero(c, 0, 0, s, 80, { fondo: col, k: 1 }); c.restore(); }); letrero(c, 540, 850, t > PERDUDES - 0.2 ? "bye bye" : "fewer words", 128, { fondo: t > PERDUDES - 0.2 ? "#ff9cc0" : "#fff", k: entra(t, t > PERDUDES - 0.2 ? PERDUDES - 0.2 : TORNEN - 0.4), ang: 0.03 });
  });
}
