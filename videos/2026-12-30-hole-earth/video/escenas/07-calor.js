// «It's also about as hot as the surface of the sun. We're ignoring that.» Todo brilla de calor; Bruno, sudando, con un ventilador diminuto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "it's@7", CALOR = f.en("hot"), SOL = f.en("sun"), IGNORA = f.en("ignoring");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#ff6a3c"; c.fillRect(-900, -900, 2900, 3800); for (let j = 0; j < 7; j++) { c.fillStyle = j % 2 ? "rgba(255,210,63,0.35)" : "rgba(255,143,63,0.55)"; c.beginPath(); c.moveTo(-60, 2400); for (let x = -60; x <= 1140; x += 60) c.lineTo(x, 1080 + j * 170 + 34 * Math.sin(x / 110 + t * 3 + j)); c.lineTo(1140, 2400); c.fill(); } const n = t > IGNORA - 0.4; const q = bru(c, { x: 500, suelo: 2080 + 10 * w, alto: 900, pose: "quieto", cara: n ? "feliz" : "ahogo", mira: n ? 0.3 : 0, sudor: true, giro: 0.03 * w, t, manoD: [720, 1600] }); c.save(); c.translate(745, 1540); e.objeto(c, (c) => { e.caja(c, -14, 30, 28, 90, 10, "#fff"); e.bola(c, 0, 0, 62, "#dfeaff"); }); c.rotate(t * 16); c.fillStyle = "#4c8dff"; for (let i = 0; i < 3; i++) { c.rotate(2.094); p.ovalo(c, 0, -28, 14, 28); c.fill(); } c.restore(); for (let i = 0; i < 3; i++) { c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 7; c.beginPath(); const x = 680 - ((t * 200 + i * 40) % 110); c.moveTo(x, 1500 + i * 34); c.lineTo(x - 44, 1500 + i * 34); c.stroke(); } letrero(c, 540, 850, n ? "we're IGNORING that" : "hot like the SUN", n ? 92 : 108, { fondo: n ? "#fff" : "#ffd23f", k: entra(t, n ? IGNORA - 0.3 : CALOR - 0.15), ang: n ? 0.03 : -0.03 });
  });
}
