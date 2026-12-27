// «You're not slow. Your brain was busy.» El cerebro corre en llamas de un lado a otro, con papeles volando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, cerebro, foc, potes, sombra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you're@4", LENT = f.en("slow"), OCUPAT = f.en("busy");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [OCUPAT, 1.08], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t * 2, "#ffb0a0", "#ffa08e", 1500); const n = t > f.en("your") - 0.1, X = 540 + (n ? 190 * Math.sin(t * 5) : 0), b = n ? 30 * Math.abs(Math.sin(t * 13)) : 0; if (n) for (let i = 0; i < 6; i++) { const q = (t * 0.9 + i / 6) % 1; c.save(); c.translate(150 + ((i * 310) % 860), 1950 - 900 * q); c.rotate(t * 4 + i); e.objeto(c, (c) => e.caja(c, -40, -52, 80, 104, 8, "#fff")); c.restore(); } sombra(c, X, 2006, 230); potes(c, X, 2000, 1.4, t, n ? 16 : 4); if (n) foc(c, X, 1590 - b, 1.5, t); cerebro(c, X, 1690 - b, 250, t, { boca: n ? "o" : "listo", cejas: n ? -0.9 : 0, mira: n ? Math.cos(t * 5) : 0, brazos: n ? [[-1.3, -0.9 + 0.3 * w], [1.3, -0.9 - 0.3 * w]] : [[-1.3, 0.5], [1.3, 0.5]] });  letrero(c, 540, 850, n ? "SO busy!!" : "not slow", 144, { fondo: n ? "#ffd23f" : "#8fe05c", k: entra(t, n ? OCUPAT - 0.2 : LENT - 0.15), ang: 0.03 });
  });
}
