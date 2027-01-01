// «Seven out of ten times, this happens at home. So the person who can help him, is you.» Diez casitas en la noche; siete se encienden.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, cor, sombra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "seven@14", SET = f.en("Seven"), CASA = f.en("home"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TU, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const m = t > f.en("so") - 0.05; c.fillStyle = "#2b3170"; c.fillRect(-900, -900, 2900, 3800); const q = p.azar("est"); for (let i = 0; i < 24; i++) { c.fillStyle = "rgba(255,255,255," + (0.4 + 0.5 * Math.abs(Math.sin(t + i))) + ")"; p.circulo(c, q.entre(0, 1080), q.entre(240, 1000), q.entre(3, 6)); c.fill(); } c.fillStyle = "#3f7a5a"; c.fillRect(-900, 2050, 2900, 1200); if (!m) { for (let i = 0; i < 10; i++) { const x = 130 + (i % 5) * 205, y = 1580 + Math.floor(i / 5) * 440, on = i < 7 && t > SET - 0.1 + i * 0.09, k = 1 + (on ? 0.12 * p.latido(t, SET - 0.1 + i * 0.09, 0.25) : 0); c.save(); c.translate(x, y); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -80, -150, 160, 150, 10, on ? "#ffe9a8" : "#565c86"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-104, -140], [0, -250], [104, -140]], 12), on ? "#ff5c5c" : "#3f4570"); }); if (on) cor(c, 0, -74, 0.2); c.restore(); } } else { c.save(); c.translate(540, 2070); e.objeto(c, (c) => { e.caja(c, -400, -700, 800, 700, 20, "#ffe9a8"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-500, -680], [0, -1010], [500, -680]], 24), "#ff5c5c"); }); c.restore(); sombra(c, 540, 2076, 180); gente(c, FILLA, { x: 540, suelo: 2070, alto: 660, pose: t > TU - 0.1 ? "arriba" : "quieto", cara: "listo", t }); } letrero(c, 540, 850, m ? "it's YOU" : t > CASA - 0.3 ? "AT HOME" : "7 out of 10", m ? 190 : t > CASA - 0.3 ? 180 : 150, { fondo: m ? "#ffd23f" : "#fff", k: entra(t, m ? TU - 0.15 : t > CASA - 0.3 ? CASA - 0.2 : SET + 0.02), ang: -0.03 });
  });
}
