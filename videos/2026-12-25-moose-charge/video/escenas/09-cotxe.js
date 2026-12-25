// «No tree? A car. A rock. Anything he can’t walk through.» Iris detrás de un coche, de una roca y de la nevera; el alce choca de frente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, copos, estallido, gente, letrero, nevado, ojos, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "no@9", COCHE = f.en("car"), ROCA = f.en("rock"), TODO = f.en("anything");
export function pinta(c, t) {
  const i = t < ROCA - 0.15 ? 0 : t < TODO - 0.1 ? 1 : 2, T = [COCHE - 0.35, ROCA - 0.15, TODO - 0.1][i], k = p.rebota(p.rango(t, T, T + 0.22)), w = Math.sin(t * 6), g = p.latido(t, T + 0.32, 0.12);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.06], [COCHE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    nevado(c, t); const listo = t > T; gente(c, IRIS, { x: 860, suelo: 1960, alto: 800, pose: listo ? "arriba" : "cabeza", cara: listo ? "contento" : "grito", mira: -0.8, giro: 0.05 * w, t }); if (listo) e.objeto(c, (c) => { c.save(); c.translate(810, 2050); c.scale(k, k); if (i === 0) { e.pieza(c, (h) => { h.beginPath(); h.moveTo(-200, -210); h.quadraticCurveTo(-170, -350, -70, -350); h.lineTo(90, -350); h.quadraticCurveTo(170, -340, 200, -210); h.closePath(); }, "#4c8dff"); e.caja(c, -290, -230, 580, 180, 50, "#4c8dff"); for (const q of [-170, 170]) { e.bola(c, q, -44, 66, "#2b2a45"); e.bola(c, q, -44, 28, "#c9cfe0"); } ojos(c, -150, -150, 0.9, t, { boca: null, mira: -0.8, cejas: 0.6 }); } else if (i === 1) { e.pieza(c, (h) => p.poligonoRedondo ? p.poligonoRedondo(h, [[-270, 0], [-230, -220], [-60, -350], [150, -310], [270, -120], [260, 0]], 50) : p.poligono(h, [[-270, 0], [-230, -220], [-60, -350], [150, -310], [270, -120], [260, 0]]), "#9aa3bd"); ojos(c, -20, -180, 1.3, t, { boca: "raya", mira: -0.8 }); } else { e.caja(c, -170, -520, 340, 520, 30, "#ff8f5c"); e.caja(c, -170, -360, 340, 14, 2, "#c9602c"); e.caja(c, 110, -320, 26, 150, 10, "#fff"); ojos(c, -20, -440, 1, t, { boca: null, mira: -0.8, cejas: 0.6 }); } c.restore(); }); const x = 130 + 60 * g; sombra(c, x, 2076, 300); alce(c, x, 2070, 0.82, t, { cara: "enfado", vapor: 1, baja: 0.35 }); estallido(c, 470, 1660, 260, p.rango(t, T + 0.28, T + 0.45), "#ffe04a"); copos(c, t, 22, 50); if (listo) letrero(c, 540, 890, ["A CAR", "A ROCK", "A FRIDGE?"][i], 140, { fondo: ["#4c8dff", "#9aa3bd", "#ff8f5c"][i], color: "#fff", k, ang: [-0.03, 0.03, -0.03][i] });
  });
}
