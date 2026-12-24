// «Send this to the friend who just got a, hey, stranger. Before they answer.» Nora, con ojos de corazón, va a pulsar enviar; Iris entra volando en plancha y le arranca el móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, NORA, estallido, gente, movil, polvo, sala, sombra, tiembla, texto } from "../comun.js";
import { corazon } from "./05-fichas.js";
const f = voz.frase(16);
export const empieza = "send@16", MENSAJE = f.en("stranger"), ANTES = f.en("before"), CONTESTA = f.en("answer");
export function pinta(c, t) {
  const u = p.rango(t, ANTES - 0.1, CONTESTA), T = p.mezcla(ANTES - 0.1, CONTESTA, 0.5), ya = t > T, w = Math.sin(t * 8), [a, b] = tiembla(t, T, 0.35, 28), ix = p.mezcla(-420, 1300, u), iy = 1420 - 200 * Math.sin(Math.PI * u), lento = p.rango(t, MENSAJE, ANTES);
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1.12], [MENSAJE, 1.2], [ANTES, 1.06], [f.hasta + 0.6, 1.14]])(t) }, () => {
    sala(c, t, { pared: "#c9b6ff", raya: "#bfa9fb", suelo: "#8a78c4" }); sombra(c, 560, 1906, 180); const r = gente(c, NORA, { x: 560, suelo: 1900, alto: 940, pose: "quieto", cara: ya ? "susto" : "contento", mira: ya ? 1 : 0.4, miraY: 0.3, giro: 0.05 * w, t, manoI: ya ? [430, 1430] : [520 + 110 * lento, 1480 - 20 * lento], manoD: ya ? [720, 1430] : [700, 1470] }); if (!ya) { const [X, Y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) corazon(c, X + q * R * 0.4, Y + 6, 0.95 + 0.12 * Math.sin(t * 12)); }); movil(c, 716, 1400, 0.56, t, { ang: 0.1, pinta: (c) => { c.fillStyle = "#eaf2ff"; c.fillRect(-110, -210, 220, 420); c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 7; c.beginPath(); c.roundRect(-86, -150, 160, 70, 30); c.fill(); c.stroke(); c.fillStyle = "#4cc9f0"; c.beginPath(); c.roundRect(-70, 90, 160, 70, 30); c.fill(); c.stroke(); } }); }
    if (u > 0 && u < 1) { c.save(); c.translate(ix, iy); c.rotate(Math.PI / 2 - 0.12); gente(c, IRIS, { x: 0, suelo: 420, alto: 860, pose: "arriba", cara: "grito", t }); c.restore(); if (ya) movil(c, ix + 480, iy - 40, 0.56, t, { ang: 0.3 + t * 3, cara: "o" }); for (let i = 0; i < 6; i++) { c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(ix - 480 - i * 40, iy - 130 + i * 52); c.lineTo(ix - 760 - i * 40, iy - 130 + i * 52); c.stroke(); } } if (ya) texto(c, 400, 760, "NOPE!", 190, { color: "#ff4f86", contorno: "#fff", k: p.rebota(p.rango(t, T, T + 0.16)), ang: -0.08 + 0.03 * w }); estallido(c, 720, 1400, 440, p.rango(t, T, T + 0.18), "#fff"); if (u >= 1) polvo(c, 1000, 1880, 260, p.rango(t, CONTESTA, CONTESTA + 0.5), { dir: -1 });
  });
}
