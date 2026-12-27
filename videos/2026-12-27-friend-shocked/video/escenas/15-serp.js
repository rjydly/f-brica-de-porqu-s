// «And a cable down on the street? That's another game. No broom. Stay far away, and call.» Un cable de la calle, serpiente gigante que echa chispas; la escoba se va de puntillas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, chispa, granera, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", CARRER = f.en("street"), ESC = f.en("broom"), LLUNY = f.en("away");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CARRER, 1.05], [ESC - 0.1, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4f568a", "#474e80", 1700, "#33324f"); c.fillStyle = "#ffd23f"; for (let i = 0; i < 5; i++) c.fillRect(-60 + i * 280, 2090, 150, 22); e.objeto(c, (c) => { e.caja(c, 850, 900, 60, 860, 10, "#8a5a3a"); e.caja(c, 730, 1010, 300, 40, 10, "#8a5a3a"); }); const Y = (q) => 1100 + 760 * q, X = (q) => 800 - 420 * q + 150 * Math.sin(q * 7 + t * 4) * q; for (const [col, W] of [["#1f1b3d", 92], ["#2f8f6a", 70]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); for (let q = 0; q <= 1.001; q += 0.04) c.lineTo(X(q), Y(q)); c.stroke(); } const hx = X(1), hy = Y(1) - 20; e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, hx, hy, 190, 130), "#3fb88a")); ojos(c, hx, hy - 30, 1.4, t, { boca: "risa", cejas: 0.95, mira: 0.8 * w }); for (let i = 0; i < 2; i++) chispa(c, hx - 60 + i * 130, hy + 120, hx - 170 + i * 330, 2090, 1, { semilla: "z" + i + Math.floor(t * 7), w: 16 }); if (t > ESC - 0.2) { const u = p.rango(t, ESC - 0.2, FIN + 0.3), J = 40 * Math.abs(Math.sin(t * 8)); granera(c, p.mezcla(800, 1010, u), 1180 - J, 0.85, 0.12, t, { boca: "o", cejas: -0.8, mira: -0.9 }); } const m = t > LLUNY - 0.3; letrero(c, 540, 850, m ? "FAR away + 911" : t > ESC - 0.2 ? "nope nope nope" : "different game", 112, { fondo: m ? "#ff3b4e" : t > ESC - 0.2 ? "#ffd76a" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? LLUNY - 0.3 : t > ESC - 0.2 ? ESC - 0.2 : f.en("game") - 0.2), ang: 0.03 });
  });
}
