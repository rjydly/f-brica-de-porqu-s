// «Because you were listening too. You were listening for a gap. For the shark.» Dentro de la cabeza de Teo: el tiburón, sentado con su maleta, mira el reloj y se levanta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, bar, gente, letrero, ojos, rayos, sombra, tiburon, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "because@12", HUECO = f.en("gap"), TIBURON = f.en("shark");
export function pinta(c, t) {
  const n = t > f.en("listening", 2) - 0.35, w = Math.sin(t * 6), s = p.rebota(p.rango(t, TIBURON - 0.15, TIBURON + 0.15));
  p.pantalla(c, { x: 540, y: n ? 1200 : p.mezcla(1150, 1180, p.rango(t, f.desde, f.en("listening", 2))), zoom: n ? p.recorrido([[f.en("listening", 2) - 0.35, 0.94], [HUECO, 1], [TIBURON, 1.08], [f.hasta + 0.4, 1.12]])(t) : p.recorrido([[f.desde, 1], [f.en("listening", 2) - 0.36, 1.35]])(t) }, () => {
    if (!n) { bar(c, t); sombra(c, 540, 1986, 190); gente(c, TEO, { x: 540, suelo: 1980, alto: 1000, pose: "piensa", cara: "contento", mira: 0.6, giro: 0.04 * w, t }); return; }
    c.fillStyle = "#ff9d8f"; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = "#f08478"; c.lineWidth = 44; c.lineCap = "round"; for (let i = 0; i < 6; i++) { c.beginPath(); for (let j = 0; j < 9; j++) { const X = -100 + j * 160, Y = 640 + i * 210; j ? c.quadraticCurveTo(X - 80, Y + (j % 2 ? 110 : -110) + 10 * Math.sin(t * 2 + i), X, Y) : c.moveTo(X, Y); } c.stroke(); } c.fillStyle = "#d9665c"; c.fillRect(-900, 1880, 2900, 1200); e.objeto(c, (c) => { e.caja(c, 230, 1690, 640, 70, 24, "#8a5a34"); for (const x of [270, 790]) e.caja(c, x, 1750, 50, 200, 10, "#6b4528"); c.save(); c.translate(250, 980); e.bola(c, 0, 0, 120, "#fff"); c.restore(); }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; for (const [l, v] of [[80, 5], [54, 0.7]]) { c.beginPath(); c.moveTo(250, 980); c.lineTo(250 + l * Math.sin(t * v), 980 - l * Math.cos(t * v)); c.stroke(); } const up = t > TIBURON - 0.15; tiburon(c, 540, up ? 1430 - 90 * Math.abs(Math.sin(t * 8)) : 1530 + 4 * w, up ? 1.1 : 1, t, { maleta: 1, boca: up ? "feliz" : "mal", cejas: up ? 0 : -0.4, brazos: 1 }); if (up) letrero(c, 560, 860, "MY TURN!", 130, { fondo: "#ffd23f", k: s, ang: -0.04 }); else if (t > HUECO - 0.6) letrero(c, 640, 900, "waiting room", 90, { k: p.rebota(p.rango(t, HUECO - 0.6, HUECO - 0.4)), ang: 0.02 });
  });
}
