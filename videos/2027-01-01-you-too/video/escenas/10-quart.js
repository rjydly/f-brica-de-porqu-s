// «It wasn't even a quarter.» La verdad: solo unos pocos lo han visto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, careta, letrero, NORA, TEO, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(10);
export const empieza = "it@10", NO = f.en("wasn't"), QUART = f.en("quarter");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a6a8a"; c.fillRect(-900, -900, 2900, 3900); const L = [NORA, LOLA, SAMIR, IRIS, ABUELO, TEO]; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const X = 150 + i * 260, Y = 1330 + j * 222, k = j * 4 + i, was = (i + j) % 2 === 0, on = k === 5 || k === 2, viu = was && !on && t < QUART - 0.3 + k * 0.03; if (on || viu) { c.fillStyle = "rgba(255,210,63,0.9)"; p.circulo(c, X, Y - 118, 106 + 5 * Math.sin(t * 6 + k)); c.fill(); } gente(c, L[(k * 5) % 6], { x: X, suelo: Y, alto: 262, pose: "quieto", cara: on || viu ? "feliz" : "normal", mira: 0, miraY: on || viu ? 0.3 : 0.9, t: t + k, ...(on || viu ? {} : { manoD: [X + 28, Y - 76] }) }); if (!on && !viu) { e.objeto(c, (c) => e.caja(c, X + 6, Y - 114, 42, 58, 9, "#2b2a45")); c.fillStyle = "#8fd0ff"; c.fillRect(X + 12, Y - 107, 30, 42); } } const h = gente(c, { ...BRUNO, ropa: "#ffe07a", franja: null }, { x: 540, suelo: 2262, alto: 490, pose: "quieto", cara: t > QUART - 0.2 ? "contento" : "duda", mira: 0.5 * Math.sin(t * 3), miraY: -0.5, t }); careta(c, h, t); letrero(c, 540, 850, t > QUART - 0.3 ? "less than a QUARTER" : "NOPE", t > QUART - 0.3 ? 86 : 210, { fondo: t > QUART - 0.3 ? "#8fe05c" : "#fff", k: entra(t, t > QUART - 0.3 ? QUART - 0.25 : NO - 0.1), ang: -0.03 });
  });
}
