// «So inside your head, you sound like a movie trailer.» En el cine, Nora se ve en el cartel de una película épica.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, TRAILER, letrero, TEO, BRUNO } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", DINS = f.en("inside"), CINEMA = f.en("movie");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1a1433"; c.fillRect(-900, -900, 2900, 3800); const z = 1 + 0.08 * p.rango(t, f.desde, FIN); e.objeto(c, (c) => e.caja(c, 90, 1000, 900, 700, 14, "#ff9a4a")); c.save(); c.beginPath(); c.rect(100, 1010, 880, 680); c.clip(); c.fillStyle = "#ffb84a"; c.fillRect(100, 1010, 880, 680); c.fillStyle = "#ffdf8a"; p.circulo(c, 540, 1420, 260 + 14 * Math.sin(t * 3)); c.fill(); c.fillStyle = "#b8503a"; c.beginPath(); c.moveTo(0, 1700); for (let i = 0; i < 12; i++) c.lineTo(100 + i * 90, 1600 - (i % 2) * 90); c.lineTo(1100, 1700); c.fill(); c.translate(540, 1690); c.scale(z, z); gente(c, TRAILER, { x: 0, suelo: 60, alto: 640, pose: "jarras", cara: "listo", habla: true, t }); c.restore(); for (let i = 0; i < 24; i++) { const q = p.azar("br" + i); c.fillStyle = "#ffd23f"; p.circulo(c, q.entre(110, 970), 1690 - ((q.entre(0, 660) + t * 160) % 660), 6); c.fill(); } c.fillStyle = "rgba(255,200,110,0.1)"; p.poligono(c, [[100, 1700], [980, 1700], [1200, 2300], [-120, 2300]]); c.fill(); [[TEO, 170], [JO, 540], [BRUNO, 910]].forEach(([Q, x], i) => { e.objeto(c, (c) => { e.bola(c, x, 1940 + 6 * Math.sin(t * 2 + i), 108, Q.colorPelo); e.caja(c, x - 160, 2010, 320, 400, 50, "#ff3b4e"); }); }); const n = t > CINEMA - 0.2; letrero(c, 540, 850, n ? "IN A WORLD..." : "in YOUR head", n ? 130 : 134, { fondo: n ? "#1f1b3d" : "#fff", color: n ? "#ffd23f" : undefined, k: entra(t, n ? CINEMA - 0.15 : DINS - 0.05), ang: n ? 0 : -0.03 });
  });
}
