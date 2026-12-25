// «Get under a table. Yes, like when you were four, and it was your castle.» Bruno, debajo de la mesa; al recordar, la mesa se vuelve castillo, con bandera, corona y osito.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, cascotes, estallido, gente, mesa, ojos, sombra, temblor } from "../comun.js";
const f = voz.frase(9);
export const empieza = "get@9", MESA = f.en("table"), CUATRO = f.en("four"), CASTILLO = f.en("castle");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, CUATRO - 0.1, CUATRO + 0.15)), n = t > CUATRO - 0.1, [a, b] = temblor(t, 0.6), w = Math.sin(t * 6), u = p.suaviza(p.rango(t, f.desde, MESA));
  p.pantalla(c, { x: 540 + a, y: 1200 + b, zoom: p.recorrido([[f.desde, 1.06], [MESA, 1.14], [CUATRO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    casa(c, t, { a: n ? "#c9b8ff" : "#ffd9a8", b: n ? "#beabfc" : "#ffcf96", s: n ? "#8d74cf" : "#c98a52", lampara: !n }); cascotes(c, t, 8, { y1: 1340 }); const r = gente(c, BRUNO, { x: p.mezcla(-60, 540, u), suelo: 1980, alto: 570, pose: "agachado", cara: n ? "feliz" : "susto", mira: n ? 0 : 0.6, giro: 0.05 * w, t }), [x, y] = r.cabeza, R = r.radio; if (n) e.objeto(c, (c) => { c.save(); c.translate(x, y - R * 0.86); c.scale(k, k); e.pieza(c, (g) => p.poligono(g, [[-88, 20], [-88, -60], [-44, -14], [0, -76], [44, -14], [88, -60], [88, 20]]), "#ffd23f"); c.restore(); }); mesa(c, 540, 1990, 1.28, t, { castillo: 0 }); if (n) { e.objeto(c, (c) => { for (let i = 0; i < 6; i++) e.caja(c, 41 + i * 179, 1350 - 104 * k, 102, 104 * k, 6, "#b48bff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 18; c.beginPath(); c.moveTo(540, 1340); c.lineTo(540, 1340 - 460 * k); c.stroke(); const h = 1340 - 460 * k; e.pieza(c, (g) => { g.beginPath(); g.moveTo(546, h); g.quadraticCurveTo(660, h - 40 + 26 * Math.sin(t * 7), 790, h + 30); g.lineTo(790, h + 160); g.quadraticCurveTo(660, h + 110 + 26 * Math.sin(t * 7), 546, h + 150); g.closePath(); }, "#ff5c8a"); }); ojos(c, 660, 1340 - 460 * k + 74, 0.62, t, { boca: "feliz" }); e.objeto(c, (c) => { c.save(); c.translate(790, 1880 + 8 * w); for (const q of [-1, 1]) e.bola(c, q * 50, -72, 30, "#a8703c"); e.bola(c, 0, -30, 78, "#a8703c"); e.pieza(c, (g) => p.ovalo(g, 0, 70, 66, 60), "#a8703c"); e.bola(c, 0, -10, 28, "#e8c9a0"); ojos(c, 0, -50, 0.5, t, { boca: null }); c.restore(); }); } estallido(c, 540, 1500, 700, p.rango(t, CUATRO - 0.1, CUATRO + 0.15), "#fff");
  });
}
