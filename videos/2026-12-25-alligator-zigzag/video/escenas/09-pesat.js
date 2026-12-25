// «Alligators like easy food. So be the most annoying lunch of its life.» Restaurante: el caimán, con servilleta; bajo la campana sale Bruno gritando con un megáfono; el caimán se tapa los oídos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, bocadillo, caiman, fondo, gente, letrero, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "alligators@9", FACIL = f.en("easy"), PESADO = f.en("annoying"), COMIDA = f.en("lunch");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("so") - 0.1, f.en("be") + 0.2)), w = Math.sin(t * 14), y = 1800;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [FACIL, 1.02], [PESADO, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffcf9a", "#ffc58a", 1860, "#a85c3c"); caiman(c, 130, 1990, 0.95, t, { servilleta: 1, abre: u > 0.5 ? 0.05 : 0.3 + 0.1 * Math.sin(t * 5), cejas: u > 0.5 ? -0.9 : 0.2, mira: u > 0.5 ? -0.6 : 0.8, cierra: u > 0.5 && w > 0.3 ? 1 : 0, ang: -0.03 * u }); if (u > 0) gente(c, BRU, { x: 790, suelo: y + 40 - 24 * Math.abs(w) * u, alto: 620 * Math.max(0.05, u), pose: "arriba", cara: "grito", mira: -0.8, giro: 0.1 * w, t }); e.objeto(c, (c) => { e.caja(c, 440, 1840, 900, 700, 20, "#fff"); e.caja(c, 400, 1820, 980, 60, 20, "#ffe9d0"); e.pieza(c, (g) => p.ovalo(g, 790, 1820, 250, 34), "#dfe6f2"); }); c.save(); c.translate(790, 1800 - 720 * u); c.rotate(0.3 * u); if (u < 1) e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.arc(0, 0, 210, Math.PI, 0); g.closePath(); }, "#c9cfe0"); e.bola(c, 0, -222, 24, "#ffd23f"); }); c.restore(); if (u > 0.6) { c.strokeStyle = "#ff5c3d"; c.lineWidth = 15; c.lineCap = "round"; for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(720, 1400, 130 + 260 * q, 2.6, 3.7); c.stroke(); } c.globalAlpha = 1; } if (t > PESADO - 0.2) bocadillo(c, 560, 870, "I HAVE OPINIONS", 88, p.rebota(p.rango(t, PESADO - 0.2, PESADO)), { ang: 0.02, lado: 1 }); else if (t > FACIL - 0.2 && u < 0.3) letrero(c, 540, 870, "easy lunch", 116, { fondo: "#8fe05c", k: p.rebota(p.rango(t, FACIL - 0.2, FACIL)), ang: -0.03 }); void tira;
  });
}
