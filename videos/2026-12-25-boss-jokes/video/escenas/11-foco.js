// «So if you want to know who’s in charge in a room, wait for a bad joke.» Sala a oscuras; la taza, con lupa y sombrero de detective; el foco recorre caras y se para en la corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, JEFE, NORA, bocadillo, corona, fondo, gente, sombra, taza } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", QUIEN = f.en("know"), MANDA = f.en("charge"), CHISTE = f.en("joke");
export function pinta(c, t) {
  const n = t > MANDA - 0.05, w = Math.sin(t * 5), x = n ? 540 : p.recorrido([[f.desde, 160], [QUIEN, 920], [f.en("in"), 160], [MANDA, 540]])(t), R = n ? 330 + 20 * w : 230;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [MANDA - 0.05, 1.02], [MANDA + 0.2, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#7f8fd0", "#8898d8", 1880, "#5f6fb0"); [[NORA, 170, 740], [IRIS, 910, 740], [JEFE, 540, 860]].forEach(([Q, X, h], i) => { sombra(c, X, 1896, 140); const l = Math.abs(x - X) < 190, r = gente(c, Q, { x: X, suelo: 1890, alto: h, pose: i === 2 ? "jarras" : "quieto", cara: i === 2 ? (n ? "listo" : "normal") : l ? "susto" : "normal", mira: i === 2 ? 0 : 0.4 * w, giro: 0.02 * Math.sin(t * 4 + i), t }); if (i === 2) corona(c, r, t); }); c.save(); c.beginPath(); c.rect(-900, -900, 2900, 3700); c.arc(x, 1290, R, 0, Math.PI * 2, true); c.closePath(); c.fillStyle = "rgba(18,14,52,0.8)"; c.fill("evenodd"); c.restore(); c.strokeStyle = "#ffe9a0"; c.lineWidth = 12; p.circulo(c, x, 1290, R); c.stroke(); const T = 300; sombra(c, T, 2080, 170); taza(c, T, 2075, 1.02, t, { boca: n ? "feliz" : "raya", cejas: 0.6, mira: n ? 0.6 : (x - 540) / 420, miraY: -0.7 }); e.objeto(c, (c) => { c.save(); c.translate(T, 1770); c.rotate(-0.08); e.pieza(c, (g) => p.ovalo(g, 0, 0, 200, 40), "#a8703c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-116, -4); g.quadraticCurveTo(-120, -150, 0, -140); g.quadraticCurveTo(120, -150, 116, -4); g.closePath(); }, "#a8703c"); e.caja(c, -118, -44, 236, 36, 10, "#5c3a28"); c.restore(); }); if (n) bocadillo(c, 480, 860, "got you", 124, p.rebota(p.rango(t, MANDA, MANDA + 0.2)), { ang: -0.02 }); void CHISTE;
  });
}
