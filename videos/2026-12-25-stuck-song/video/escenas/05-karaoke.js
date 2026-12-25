// «Here’s the secret. When a song plays in your head, you’re singing it. Silently.» Teo, en una reunión, cara de póker y boca cerrada; por la cabeza abierta, el cerebro se desgañita en un karaoke.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, cerebro, foco, fondo, gente, letrero, notitas, sombra, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "here's@5", CANTAS = f.en("singing"), CALLADO = f.en("silently");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("when") - 0.1, f.en("head"))), w = Math.sin(t * 5), b = 18 * Math.abs(Math.sin(t * 8));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [f.en("head"), 1], [CANTAS, 1.05], [CALLADO, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#a9c4f0", "#9ebbec", 1980, "#6f83b8"); sombra(c, 540, 2110, 240); const r = gente(c, TEO, { x: 540, suelo: 2100, alto: 860, pose: "quieto", cara: "listo", mira: t > CALLADO ? 0.8 : 0.5 * w, giro: 0.02 * w, t }), [x, y] = r.cabeza, R = r.radio; if (u > 0) { const Y = y - R * 0.62 - 40 * u; c.save(); c.translate(x, Y); c.scale(1, u); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-R * 0.8, 40); g.lineTo(-420, -410); g.quadraticCurveTo(0, -500, 420, -410); g.lineTo(R * 0.8, 40); g.closePath(); }, "#5a2fae")); c.save(); c.beginPath(); c.moveTo(-R * 0.76, 30); c.lineTo(-408, -402); c.quadraticCurveTo(0, -488, 408, -402); c.lineTo(R * 0.76, 30); c.closePath(); c.clip(); foco(c, -170, -480, 40, 200); foco(c, 170, -480, 40, 200, "rgba(120,220,255,0.22)"); notitas(c, 0, 20, t, { alto: 400, ancho: 640, col: "#ffd23f" }); cerebro(c, 0, -170 - b, 130, t, { boca: "risa", cierra: Math.sin(t * 5) > 0 ? 1 : 0, cejas: -0.5, brazos: [[-1.5, -0.7 + 0.15 * w], [0.62, 0.72]] }); tira(c, [80, -76 - b, 30, -92 - b], 18, "#2b2038"); e.bola(c, 24, -94 - b, 20, "#c9d2e0"); c.restore(); c.restore(); } e.objeto(c, (c) => { e.caja(c, -100, 1890, 1300, 50, 10, "#a8703c"); e.caja(c, 160, 1790, 90, 100, 14, "#fff"); }); if (t > CALLADO - 0.2) letrero(c, 800, 1660, "(silence)", 76, { k: p.rebota(p.rango(t, CALLADO - 0.2, CALLADO)), ang: 0.05 });
  });
}
