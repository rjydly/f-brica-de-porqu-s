// «A freight train at fifty-five miles an hour can take a mile to stop. Or more.» La distancia de frenado: una milla, campo de fútbol tras campo de fútbol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, trenL, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "a@7", VEL = f.en("fifty-five"), MILLA = f.en("mile"), MES = f.en("more");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#4a43a0"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#453e98"; for (let i = 0; i < 9; i++) c.fillRect(-60 + i * 150, -900, 75, 3800); const u = p.rango(t, f.en("can") - 0.2, FIN + 0.1), N = Math.floor(u * 18.99); for (let i = 0; i < 18; i++) { const x = 150 + (i % 6) * 156, y = 1130 + Math.floor(i / 6) * 260, k = i < N ? entra(t, f.en("can") - 0.2 + (i + 1) / 18.99 * (FIN + 0.3 - f.en("can"))) : 0; c.globalAlpha = 0.25; c.fillStyle = "#fff"; c.fillRect(x - 66, y - 105, 132, 210); c.globalAlpha = 1; if (k > 0) { c.save(); c.translate(x, y); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -66, -105, 132, 210, 8, "#4fae5a", { grosor: 6 })); c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.stroke(); p.circulo(c, 0, 0, 26); c.stroke(); c.restore(); } } trenL(c, p.mezcla(700, 330, u), 2100, 0.55, t, 4); letrero(c, 540, 850, t > MILLA - 0.2 ? "1 MILE to stop" : "55 mph", t > MILLA - 0.2 ? 116 : 160, { fondo: t > MILLA - 0.2 ? "#ff3b4e" : "#fff", color: t > MILLA - 0.2 ? "#fff" : undefined, k: entra(t, t > MILLA - 0.2 ? MILLA - 0.1 : VEL - 0.1), ang: -0.03 });
  });
}
