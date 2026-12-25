// «And your brain has one silly rule. If it sees something a lot, it likes it.» Por una cinta pasan la misma taza, el mismo zapato, el mismo calcetín; el cerebro abraza cada cosa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cerebro, corazones, letrero, ojos, rayos, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", REGLA = f.en("rule"), MUCHO = f.en("lot"), GUSTA = f.en("likes");
function cosa(c, i, t) { if (i === 0) { tira(c, [70, -40, 130, -40, 120, 40, 66, 40], 26, "#4c8dff"); e.caja(c, -80, -90, 160, 180, 26, "#4c8dff"); } else if (i === 1) e.pieza(c, (g) => { g.beginPath(); g.moveTo(-100, -80); g.lineTo(0, -80); g.quadraticCurveTo(20, -10, 120, 10); g.quadraticCurveTo(140, 80, 110, 90); g.lineTo(-100, 90); g.closePath(); }, "#ff7a3d"); else e.pieza(c, (g) => { g.beginPath(); g.moveTo(-60, -110); g.lineTo(40, -110); g.lineTo(44, 10); g.quadraticCurveTo(130, 30, 110, 90); g.lineTo(-20, 90); g.quadraticCurveTo(-64, 80, -60, 20); g.closePath(); }, "#6fcf4a"); ojos(c, -10, 10, 0.8, t, { boca: "feliz" }); }
export function pinta(c, t) {
  const g = t > GUSTA - 0.15, w = Math.sin(t * 6), v = t * 330, a = g ? 60 : 0;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [REGLA, 1], [GUSTA, 1.04], [f.hasta + 0.4, 1.14]])(t) }, () => {
    rayos(c, t, "#2f9e9a", "#3aaaa6", 1200); if (t > REGLA - 0.3) letrero(c, 540, 830, t > MUCHO - 0.1 ? "seen a lot = love" : "RULE #1", t > MUCHO - 0.1 ? 96 : 150, { fondo: "#fff", color: "#ff3b7a", k: p.rebota(p.rango(t, t > MUCHO - 0.1 ? MUCHO - 0.1 : REGLA - 0.3, (t > MUCHO - 0.1 ? MUCHO - 0.1 : REGLA - 0.3) + 0.18)), ang: -0.03 }); cerebro(c, 540, 1330 + 10 * w, 1.55, t, { boca: g ? "risa" : "feliz", mira: g ? 0 : Math.sin(t * 5), cierra: g && Math.sin(t * 2) > -0.4, brazos: [[-150 + a, 190 + 10 * w], [150 - a, 190 - 10 * w]] }); e.objeto(c, (c) => { e.caja(c, -200, 1800, 1500, 90, 40, "#6f7690"); for (let i = 0; i < 9; i++) e.bola(c, ((i * 160 + v) % 1440) - 160, 1846, 24, "#c5cbdd"); for (let i = 0; i < 6; i++) { c.save(); c.translate(((i * 270 + v) % 1620) - 260, 1705 - 14 * Math.abs(Math.sin(t * 8 + i))); cosa(c, i % 3, t); c.restore(); } }); if (g) { corazones(c, 130, 1560, t, { n: 5, ancho: 260, alto: 380 }); corazones(c, 950, 1560, t + 1, { n: 5, ancho: 260, alto: 380 }); }
  });
}
