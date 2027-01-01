// «One of them is already empty.» Una taza está vacía; el pequeño, con bigote de chocolate.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, PETIT, tassa, letrero } from "../comun.js";
const f = voz.frase(18);
export const empieza = "one@18", UNA = f.en("One"), BUIDA = f.en("empty");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#2c3478", "#283072"); const b = 6 * Math.sin(t * 5); const h = gente(c, PETIT, { x: 420, suelo: 2420 + b, alto: 1240, pose: "quieto", cara: t > BUIDA - 0.1 ? "feliz" : "contento", mira: t > BUIDA - 0.1 ? 0 : 0.7, t, manoD: [690, 1830] }); const [hx, hy] = h.cabeza, R = h.radio; c.strokeStyle = "#7a4630"; c.lineWidth = R * 0.13; c.lineCap = "round"; c.beginPath(); c.moveTo(hx - R * 0.3, hy + R * 0.34); c.quadraticCurveTo(hx - R * 0.14, hy + R * 0.22, hx, hy + R * 0.3); c.quadraticCurveTo(hx + R * 0.14, hy + R * 0.22, hx + R * 0.3, hy + R * 0.34); c.stroke(); const k = p.rango(t, BUIDA - 0.5, BUIDA - 0.1); c.save(); c.translate(800, 1740); c.rotate(2.5 * k); tassa(c, 0, 0, 1.35, t, { buida: 1 }); c.restore(); if (k >= 1) { const q = ((t - BUIDA) * 1.2) % 1; c.fillStyle = "#7a4630"; p.circulo(c, 740, 1870 + 320 * q * q, 17); c.fill(); } letrero(c, 540, 850, t > BUIDA - 0.3 ? "EMPTY." : "ONE of them...", t > BUIDA - 0.3 ? 200 : 124, { fondo: "#fff", k: entra(t, t > BUIDA - 0.3 ? BUIDA - 0.25 : UNA + 0.05), ang: -0.03 });
  });
}
