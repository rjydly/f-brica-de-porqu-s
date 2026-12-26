// «And here's what you can't see. Maybe the road isn't there anymore.» Un corte de la carretera: por encima, agua tranquila; por debajo, un agujero enorme donde se cae el asfalto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, entra, coche, az, BARRO, lluvia, cielo, corriente, texto, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", VES = f.en("see"), QUIZA = f.en("maybe"), NOESTA = f.en("anymore");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [VES, 1.06], [QUIZA, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, QUIZA - 0.05, QUIZA + 0.4)), q = p.rango(t, NOESTA - 0.35, FIN + 0.3); cielo(c, t); lluvia(c, t, 18); c.fillStyle = BARRO; c.fillRect(-900, 1500, 2900, 500); c.fillStyle = "#7a5236"; c.fillRect(-900, 1880, 2900, 1200); c.fillStyle = "#6b452c"; for (let i = 0; i < 14; i++) { p.ovalo(c, az(i) * 1100, 2000 + az(i + 5) * 300, 40, 22); c.fill(); } c.fillStyle = "#565d78"; c.fillRect(-900, 1760, 2900, 130); c.fillStyle = "#ffe27a"; for (let i = 0; i < 6; i++) c.fillRect(i * 230 - 40, 1764, 130, 16);
    c.fillStyle = "#3a2418"; c.beginPath(); c.moveTo(300, 1756); c.quadraticCurveTo(340, 2230, 560, 2250); c.quadraticCurveTo(840, 2230, 860, 1756); c.closePath(); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; c.stroke(); c.save(); c.beginPath(); c.moveTo(300, 1740); c.quadraticCurveTo(340, 2230, 560, 2250); c.quadraticCurveTo(840, 2230, 860, 1740); c.closePath(); c.clip(); for (let i = 0; i < 3; i++) { const Y = 1810 + 420 * ((t * 0.7 + i / 3) % 1); c.save(); c.translate(430 + i * 150, Y); c.rotate(t * 2 + i); e.pieza(c, (g) => p.poligonoRedondo(g, [[-60, -34], [50, -44], [66, 30], [-44, 40]], 8), "#565d78"); c.restore(); } ojos(c, 580, 1980, 1.6, t, { boca: "risa", cejas: 0.9, mira: -0.6, miraY: -0.6 }); c.restore();
    coche(c, 90 + 170 * q, 1760, 0.6, t, { boca: q > 0.1 ? "o" : "feliz", cejas: q > 0.1 ? -0.9 : 0, mira: 0.9, miraY: 0.6, gira: t * 3 }); if (u < 1) { c.save(); c.globalAlpha = 1 - u; corriente(c, 1560, t, { trastos: 0 }); c.restore(); } corriente(c, 1560, t, { op: 0.42, trastos: 0 }); if (u < 1) { const X = 560 + 260 * Math.sin(t * 1.6), Y = 1500 + 60 * w; c.save(); c.globalAlpha = 1 - u; tira(c, [X + 130, Y + 150, X + 260, Y + 330], 50, "#a8703c"); c.fillStyle = "rgba(235,248,255,0.55)"; p.circulo(c, X, Y, 190); c.fill(); for (const [col, W] of [["#1f1b3d", 56], ["#ffd23f", 34]]) { c.strokeStyle = col; c.lineWidth = W; p.circulo(c, X, Y, 190); c.stroke(); } texto(c, X, Y, "?", 230, { color: "#fff", contorno: "#1f1b3d" }); c.restore(); } if (t > QUIZA - 0.05) letrero(c, 540, 860, "road not found", 116, { fondo: "#23306a", color: "#fff", k: entra(t, QUIZA), ang: -0.02 });
  });
}
