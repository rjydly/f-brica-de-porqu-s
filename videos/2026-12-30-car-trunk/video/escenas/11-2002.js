// «So if your car is from two thousand two or later, look for the glow.» Un calendario que pasa hasta 2002; el tirador se enciende.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, tirador, texto, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", ANY = f.en("two"), BRILLA = f.en("glow");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98"); const N = Math.round(p.mezcla(1990, 2002, p.rango(t, f.desde + 0.1, ANY + 0.4))), z = N < 2002 ? (t * 9) % 1 : 0; e.objeto(c, (c) => { e.caja(c, 240, 1090, 600, 500, 34, "#fff"); e.caja(c, 240, 1090, 600, 130, 34, "#ff5c5c"); }); texto(c, 540, 1160, "car made in", 70, { color: "#fff" }); texto(c, 540, 1410, String(N) + (N === 2002 ? "+" : ""), 190 * (1 + 0.08 * p.latido(t, ANY + 0.45, 0.3))); if (z > 0) { c.save(); c.globalAlpha = 1 - z; c.translate(540 + 200 * z, 1410 - 300 * z); c.rotate(z); e.objeto(c, (c) => e.caja(c, -270, -170, 540, 330, 24, "#fff")); c.restore(); } const b = p.rango(t, BRILLA - 0.3, BRILLA); tirador(c, 540, 1880, 1.35 * (1 + 0.05 * w * b), t, b); letrero(c, 540, 850, t > BRILLA - 0.3 ? "find the GLOW" : "2002 or NEWER", 122, { fondo: t > BRILLA - 0.3 ? "#9dff6a" : "#fff", k: entra(t, t > BRILLA - 0.3 ? BRILLA - 0.15 : ANY - 0.1), ang: 0.03 });
  });
}
