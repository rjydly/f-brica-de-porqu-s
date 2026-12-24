// «Pulling it out takes as much force as lifting a car.» La bota, atada con una cadena a un coche: Teo tira de una polea y el coche sube; el conductor saluda desde dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, hombre, playa, polvo, sombra, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "pulling@7", IGUAL = f.en("force"), COCHE = f.en("car");
export function pinta(c, t) {
  const u = p.recorrido([[f.desde, 0], [IGUAL, 0.35], [COCHE, 1]])(t), te = 7 * Math.sin(t * 40), w = Math.sin(t * 9), Y = 1080 - 122 * u + te * 0.5, [a, b] = tiembla(t, COCHE, 0.4, 18);
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.16], [IGUAL, 1.04], [COCHE, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    playa(c, t); sombra(c, 540, 1896, 330); hombre(c, { x: 540 + te * 0.4, suelo: 1890, alto: 740 + 60 * u, pose: "arriba", cara: "dolor", t, giro: 0.03 * Math.sin(t * 30) }); for (let i = 0; i < 6; i++) { const q = (t * 1.8 + i / 6) % 1, m = i % 2 ? 1 : -1; e.bola(c, 540 + m * (120 + 150 * q), 1560 - 80 * q + 210 * q * q, 17, "#7fd4ff", { grosor: 5 }); } e.objeto(c, (c) => { c.save(); c.translate(540, Y); c.rotate(0.03 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-230, -90); g.quadraticCurveTo(-180, -290, -60, -290); g.lineTo(110, -290); g.quadraticCurveTo(210, -280, 250, -90); g.closePath(); }, "#ff5c5c"); c.fillStyle = "#cfeeff"; c.beginPath(); c.moveTo(-180, -100); c.quadraticCurveTo(-140, -246, -50, -250); c.lineTo(100, -250); c.quadraticCurveTo(170, -240, 200, -100); c.closePath(); c.fill(); c.save(); c.clip(); p.persona(c, e, { x: 20, suelo: 230, alto: 520, quien: SAMIR, pose: "quieto", cara: "contento", t, manoD: [120, -150 + 26 * w] }); c.restore(); e.caja(c, -350, -110, 700, 190, 60, "#ff5c5c"); e.bola(c, 326, -30, 28, "#fff3a8"); e.caja(c, -350, 40, 700, 40, 18, "#c9303f"); for (const q of [-1, 1]) { e.bola(c, q * 200, 84, 80, "#2b2a45"); e.bola(c, q * 200, 84, 34, "#c5cbdd"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 8; c.beginPath(); c.moveTo(q * 200, 84); c.lineTo(q * 200 + 32 * Math.cos(t * 9), 84 + 32 * Math.sin(t * 9)); c.stroke(); } c.restore(); }); polvo(c, 540, 1890, 200, (t * 1.6) % 1);
  });
}
