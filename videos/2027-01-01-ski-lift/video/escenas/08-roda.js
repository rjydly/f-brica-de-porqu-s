// «Most of the time, it starts again in a few minutes.» En la sala de máquinas, el mecánico aprieta una tuerca; la rueda arranca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, MECANIC, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "most@8", TORNA = f.en("starts"), MINUTS = f.en("minutes");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc48a", "#fbbb7e", 2060, "#8d95b3"); const v = t > TORNA - 0.1 ? (t - TORNA + 0.1) * 2.2 : 0.04 * Math.sin(t * 16); c.save(); c.translate(700, 1560); c.rotate(v); e.objeto(c, (c) => { e.bola(c, 0, 0, 330, "#ffb52e"); e.bola(c, 0, 0, 250, "#ffe2b0"); for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * 0.785); e.caja(c, -250, -20, 500, 40, 10, "#ffb52e"); c.restore(); } e.bola(c, 0, 0, 74, "#8d95b3"); }); c.restore(); sombra(c, 260, 2130, 170); gente(c, MECANIC, { x: 250, suelo: 2124, alto: 940, pose: "quieto", cara: t > TORNA ? "feliz" : "listo", mira: 0.7, t, manoD: [400, 1800 + 30 * Math.sin(t * 9) * (t > TORNA ? 0 : 1)] }); c.save(); c.translate(410, 1800 + 30 * Math.sin(t * 9) * (t > TORNA ? 0 : 1)); c.rotate(1.25); e.objeto(c, (c) => { e.caja(c, -18, -230, 36, 240, 16, "#c9cfe6"); e.bola(c, 0, -240, 48, "#c9cfe6"); e.bola(c, 0, -240, 20, "#ffc48a"); }); c.restore(); if (t > MINUTS - 0.5) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; c.fillStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; p.circulo(c, 900 + 60 * q, 1240 - 120 * q, 20 + 40 * q); c.fill(); } letrero(c, 540, 850, t > MINUTS - 0.3 ? "a FEW minutes" : "it STARTS again", t > MINUTS - 0.3 ? 124 : 112, { fondo: t > MINUTS - 0.3 ? "#8fe05c" : "#fff", k: entra(t, t > MINUTS - 0.3 ? MINUTS - 0.25 : TORNA - 0.2), ang: -0.03 });
  });
}
