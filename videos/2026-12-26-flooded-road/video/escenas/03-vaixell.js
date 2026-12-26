// «But your car has a secret. It's a boat. A really bad one.» El coche confiesa: gorra de capitán, velita y un chorro que se le escapa por debajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, coche, corriente, capitan, sombra, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", SECRETO = f.en("secret"), BARCO = f.en("boat"), MALO = f.en("bad");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [SECRETO, 1.03], [BARCO, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const b = p.suaviza(p.rango(t, BARCO - 0.25, BARCO + 0.1)), k = entra(t, BARCO - 0.2), n = t > MALO - 0.15, y = 1840 + 12 * w * b + (n ? 60 * p.rango(t, MALO, FIN) : 0), a = 0.05 * Math.sin(t * 3) * b + (n ? 0.1 : 0);
    rayos(c, t, "#a9dcf7", "#97d0f0", 1500); if (b < 1) { c.fillStyle = "#565d78"; c.fillRect(-900, 1850, 2900, 900); } sombra(c, 540, 1856, 400 * (1 - b));
    if (k > 0) { c.save(); c.translate(540, y - 480); c.rotate(a); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -14, -470, 28, 520, 8, "#a8703c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(26, -440); g.quadraticCurveTo(330 + 20 * w, -240, 26, -60); g.closePath(); }, "#fff"); e.pieza(c, (g) => p.poligono(g, [[-14, -470], [-130, -440 + 10 * w], [-14, -404]]), "#ff5c5c"); }); c.restore(); }
    coche(c, 540, y, 1.18, t, { ang: a, boca: n ? "mal" : b > 0.5 ? "risa" : "feliz", cejas: n ? -0.8 : 0.3, mira: 0.3 * w, cierra: t > SECRETO && t < SECRETO + 0.3 ? 1 : 0 }); if (k > 0) capitan(c, 500 + 500 * a, y - 488, 1.15 * k, a - 0.05); if (b > 0) corriente(c, p.mezcla(2300, 1770, b), t, { op: 0.9, trastos: 0 });
    if (n) for (const [x, q] of [[240, -1], [860, 1]]) { c.strokeStyle = "#cfefff"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); c.moveTo(x, 1640); c.quadraticCurveTo(x + q * 90, 1420 + 14 * Math.sin(t * 20), x + q * 170, 1600); c.stroke(); }
    if (t > SECRETO - 0.1) letrero(c, 540, 860, n ? "a really bad one" : t > BARCO - 0.2 ? "it's a boat" : "a secret", n ? 100 : 128, { fondo: n ? "#ff5c5c" : "#ffd23f", color: n ? "#fff" : "#1f1b3d", k: entra(t, n ? MALO - 0.15 : t > BARCO - 0.2 ? BARCO - 0.2 : SECRETO - 0.1), ang: -0.03 });
  });
}
