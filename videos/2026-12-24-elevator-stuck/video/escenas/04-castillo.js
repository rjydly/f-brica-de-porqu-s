// «So stay inside. Inside is the safe part.» A la cabina le salen almenas, banderas y un foso con cocodrilo: es un castillo, y Teo asoma con corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, ascensor, cara, confeti, estallido } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", DENTRO = f.en("inside"), SEGURO = f.en("safe");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, DENTRO - 0.05, DENTRO + 0.3)), hay = t > DENTRO - 0.05, w = Math.sin(t * 9), z = p.recorrido([[f.desde, 1.18], [DENTRO, 1.1], [DENTRO + 0.35, 0.94], [SEGURO, 1], [f.hasta + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1040, zoom: z }, () => {
    c.fillStyle = hay ? "#8fd0ff" : "#3b3f63"; c.fillRect(-900, -900, 2900, 3000); if (hay) { c.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { p.nube(c, -200 + ((i * 420 + t * 60) % 1700), 560 + (i % 2) * 130, 260, 110); c.fill(); } c.fillStyle = "#63c132"; c.fillRect(-900, 1500, 2900, 500); }
    if (hay) { e.objeto(c, (c) => { for (const q of [-1, 1]) { const x = 540 + q * 330; e.caja(c, x - 90, 1560 - 700 * k, 180, 720 * k, 10, "#aeb8cf"); for (let i = -1; i < 2; i++) e.caja(c, x + i * 66 - 26, 1510 - 700 * k, 52, 66, 6, "#aeb8cf"); c.fillStyle = "#1f1b3d"; c.beginPath(); c.roundRect(x - 22, 1700 - 700 * k, 44, 90, 22); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); c.moveTo(x, 1510 - 700 * k); c.lineTo(x, 1350 - 700 * k); c.stroke(); const y = 1350 - 700 * k; e.pieza(c, (g) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 24 + 20 * w, x + 130, y + 40 + 14 * w); g.lineTo(x, y + 80); g.closePath(); }, q < 0 ? "#ff5c5c" : "#a06bff"); } }); }
    ascensor(c, 540, 1520, 1.25, t, { boca: hay ? "risa" : "feliz", cable: hay ? 0 : 1500, abre: 0.8, estira: 1 + 0.03 * w }); c.save(); c.beginPath(); c.rect(352, 1182, 376, 300); c.clip(); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: 1560 - 10 * Math.abs(w), alto: 430, quien: TEO, pose: t > SEGURO ? "saluda" : "jarras", cara: "contento", t }); if (hay) { const [X, Y] = r.cabeza, R = r.radio; e.pieza(c, (g) => p.poligono(g, [[X - R * 0.7, Y - R * 0.6], [X - R * 0.85, Y - R * 1.4], [X - R * 0.3, Y - R * 1], [X, Y - R * 1.55], [X + R * 0.3, Y - R * 1], [X + R * 0.85, Y - R * 1.4], [X + R * 0.7, Y - R * 0.6]]), "#ffc93c", { grosor: 7 }); } }); c.restore();
    if (hay) { e.objeto(c, (c) => { for (let i = 0; i < 5; i++) e.caja(c, 330 + i * 86, 1500 - 60 * k, 76, 80 * k, 6, "#aeb8cf"); }); c.fillStyle = "#3aa0ff"; c.beginPath(); c.moveTo(-900, 1620); for (let i = 0; i <= 40; i++) c.lineTo(-900 + i * 75, 1610 + 12 * Math.sin(i * 1.4 + t * 5)); c.lineTo(2100, 2900); c.lineTo(-900, 2900); c.closePath(); c.fill(); const x = 540 + 260 * Math.sin(t * 1.6), d = Math.cos(t * 1.6) > 0 ? 1 : -1; e.objeto(c, (c) => { c.save(); c.translate(x, 1700 + 10 * w); c.scale(d, 1); e.caja(c, -190, -34, 300, 84, 40, "#2fae66"); e.caja(c, 60, -10 - 24 * Math.abs(w), 210, 40, 18, "#2fae66"); e.caja(c, 60, 22, 200, 36, 16, "#2fae66"); e.bola(c, 70, -50, 34, "#fff"); c.fillStyle = "#1f1b3d"; p.circulo(c, 80, -50, 14); c.fill(); c.restore(); }); }
    estallido(c, 540, 1200, 560, p.rango(t, DENTRO - 0.05, DENTRO + 0.16), "#ffffff"); confeti(c, t, SEGURO);
  });
}
