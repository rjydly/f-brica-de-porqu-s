// «Stop. Lean back. Wiggle. Float.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas } from "../comun.js";
const f = voz.frase(16);
export const empieza = "stop@16", TODAS = ["stop", "lean", "wiggle", "float"].map((w) => f.en(w));
const cuerpo = (c, a, t) => { c.save(); c.rotate(a); e.bola(c, 0, -74, 44, "#b97a50"); e.caja(c, -36, -34, 72, 86, 22, "#ff7a3d"); e.caja(c, -32, 46, 28, 70, 12, "#3a5bbf"); e.caja(c, 6, 46, 28, 70, 12, "#3a5bbf"); c.restore(); };
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    c.fillStyle = "#ffb03c"; c.fillRect(-900, -900, 2900, 3700); c.save(); c.translate(540, 1080); c.rotate(t * 0.12); c.fillStyle = "#ffbf5c"; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2200, i * 0.5236, i * 0.5236 + 0.26); c.closePath(); c.fill(); } c.restore();
    fichas(c, t, [{ T: TODAS[0], dice: "STOP", color: "#ff5c5c", icono: (c, t) => { e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.39; g.lineTo(108 * Math.cos(a), 108 * Math.sin(a)); } g.closePath(); }, "#fff"); e.caja(c, -44, -14, 88, 84, 26, "#ffd2b0"); for (let i = 0; i < 4; i++) e.caja(c, -44 + i * 22, -72 + 6 * Math.sin(t * 9 + i), 22, 80, 11, "#ffd2b0", { grosor: 6 }); } }, { T: TODAS[1], dice: "LEAN BACK", color: "#4cc9f0", tam: 72, icono: (c, t) => cuerpo(c, -0.75 + 0.3 * Math.sin(t * 5), t) }, { T: TODAS[2], dice: "WIGGLE", color: "#a06bff", icono: (c, t) => { for (const q of [-1, 1]) { c.save(); c.translate(q * 54, -110); c.rotate(0.3 * Math.sin(t * 9 + q)); e.caja(c, -27, 0, 54, 170, 18, "#3a5bbf"); e.caja(c, -30, 150, 88, 46, 18, "#ffc93c"); c.restore(); } } }, { T: TODAS[3], dice: "FLOAT", color: "#2fc77e", icono: (c, t) => { c.save(); c.translate(0, 10 * Math.sin(t * 7)); cuerpo(c, -1.57, t); c.restore(); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, 120); for (let i = 0; i <= 10; i++) g.lineTo(-150 + i * 30, 56 + 9 * Math.sin(i * 1.5 + t * 8)); g.lineTo(150, 120); g.closePath(); }, "#e3ac58"); } }]);
  });
}
