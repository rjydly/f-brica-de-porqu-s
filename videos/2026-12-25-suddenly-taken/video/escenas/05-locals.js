// «Think of two restaurants. One is empty. One has a line.» Dos restaurantes con cara: el vacío, con una bola de paja; el otro, con cola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, SAMIR, gente, letrero, local, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "think@5", DOS = f.en("two"), VACIO = f.en("empty"), COLA = f.en("line");
export const calle = (c, t) => { c.fillStyle = "#9fe0ff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (const [x, y] of [[180, 800], [900, 850]]) { p.nube(c, x + 14 * Math.sin(t), y, 220, 84); c.fill(); } c.fillStyle = "#c9c4d6"; c.fillRect(-900, 1560, 2900, 1700); c.fillStyle = "#b0aac2"; c.fillRect(-900, 1560, 2900, 18); };
export function pinta(c, t) {
  const a = p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.25)), b = p.rebota(p.rango(t, DOS - 0.1, DOS + 0.2)), q = p.rango(t, VACIO - 0.5, VACIO + 0.7), w = Math.sin(t * 6);
  p.pantalla(c, { x: p.recorrido([[f.desde, 540], [VACIO - 0.2, 440], [VACIO + 0.3, 440], [COLA, 600]])(t), y: 1180, zoom: p.recorrido([[f.desde, 1], [VACIO - 0.2, 1.12], [VACIO + 0.3, 1.12], [COLA, 1.04]])(t) }, () => {
    calle(c, t); if (a > 0.02) local(c, 275, 1570, 0.94 * a, t, { col: "#7d88b0" }); if (b > 0.02) local(c, 805, 1570, 0.94 * b, t, { lleno: 1 }); if (q > 0 && q < 1) { c.save(); c.translate(p.mezcla(-100, 560, q), 1760 - 70 * Math.abs(Math.sin(t * 7))); c.rotate(t * 7); c.strokeStyle = "#8a5a34"; c.lineWidth = 9; for (let j = 0; j < 5; j++) { p.ovalo(c, 0, 0, 74, 34 + 8 * j, j * 0.6); c.stroke(); } c.restore(); } [[SAMIR, 990], [IRIS, 800], [ABUELO, 610], [BRUNO, 420]].forEach(([g, x], i) => { const u = p.llega(p.rango(t, COLA - 0.5 + i * 0.1, COLA + i * 0.1)); if (u > 0) { const X = p.mezcla(1400, x, u); sombra(c, X, 2036, 110); gente(c, g, { x: X, suelo: 2030 - 14 * Math.abs(Math.sin(t * 7 + i)), alto: 640, pose: "quieto", cara: i % 2 ? "contento" : "feliz", mira: 0.7, t: t + i }); } });
  });
}
