// «And this one? We’re not telling you.» La tercera ficha: una silueta con interrogante; se abre un poco la cortina... y cae un candado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, estallido, rayos, texto, tiembla } from "../comun.js";
import { ficha, samir, teo } from "./05-fichas.js";
const f = voz.frase(6);
export const empieza = "and@6", ESTE = f.en("one"), NO = f.en("not");
export function misterio(c, t, x, y, s, k, ang = 0) { ficha(c, x, y, s, k, ang, "#ffe27a", (c) => { p.persona(c, e, { x: 0, suelo: 540, alto: 830, quien: { ...BRUNO, piel: "#3a3560", colorPelo: "#3a3560", ropa: "#3a3560", franja: "#3a3560", pantalon: "#3a3560" }, pose: "quieto", cara: "dormido", giro: 0.07 * Math.sin(t * 6), t }); }); if (k > 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s * k, s * k); texto(c, 0, -70, "?", 300 + 16 * Math.sin(t * 7), { color: "#fff", contorno: "#1f1b3d" }); c.restore(); } }
export function candado(c, x, y, s, k, t) { if (k <= 0) return; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(0.08 * Math.sin(t * 9)); c.scale(s * k, s * k); for (const [q, w] of [["#1f1b3d", 54], ["#c5cbdd", 32]]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.arc(0, -70, 66, Math.PI, 0); c.lineTo(66, 0); c.moveTo(-66, -70); c.lineTo(-66, 0); c.stroke(); } e.caja(c, -110, -30, 220, 180, 30, "#ff9d3c"); c.fillStyle = "#1f1b3d"; p.circulo(c, 0, 46, 24); c.fill(); c.fillRect(-9, 50, 18, 56); c.restore(); }); }
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.desde, f.desde + 0.2)), q = t > NO - 0.05 ? p.rebota(p.rango(t, NO - 0.05, NO + 0.14)) : 0, [a, b] = tiembla(t, NO, 0.35, 24), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1], [ESTE, 1.06], [NO, 1.14], [f.hasta + 0.4, 1.26]])(t) }, () => {
    rayos(c, t, "#6f5ae0", "#7a66ea"); teo(c, t, 120, 960, 0.8, 1, -0.14); samir(c, t, 960, 960, 0.8, 1, 0.14); misterio(c, t, 540, 1240, 1.32, k, 0.03 * w); candado(c, 540, 1530, 1.2, q, t); estallido(c, 540, 1500, 460, p.rango(t, NO - 0.05, NO + 0.16), "#fff");
  });
}
