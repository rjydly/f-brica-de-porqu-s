// «Try it tonight. Can I have a fry, because I want a fry?» En la hamburguesería, Iris le quita una patata a Samir, que asiente sin saber por qué; la patata, horrorizada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, SAMIR, bocadillo, fondo, gente, ojos, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "try@14", PIDE = f.en("can"), PATATA = f.en("fry"), PORQUE = f.en("because"), QUIERO = f.en("want");
export function pinta(c, t) {
  const w = Math.sin(t * 6), g = p.suaviza(p.rango(t, PATATA - 0.2, PATATA + 0.15)), r = p.suaviza(p.rango(t, PORQUE + 0.1, QUIERO)), d = t > PORQUE + 0.2;
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.12], [PIDE, 1], [PATATA, 1.04], [f.hasta + 0.5, 1.16]])(t) }, () => {
    fondo(c, "#ffb0a0", "#ffa694", 1800, "#c9584e"); c.save(); c.globalAlpha = 0.18; c.fillStyle = "#fff3a8"; p.poligono(c, [[380, 760], [700, 760], [980, 1700], [100, 1700]]); c.fill(); c.restore(); gente(c, SAMIR, { x: 810, suelo: 2100, alto: 1000, pose: "quieto", cara: d ? "contento" : "duda", mira: -1, miraY: 0.3, giro: d ? 0.06 * Math.sin(t * 11) : 0.03 * w, t }); const X = p.mezcla(p.mezcla(430, 500, g), 420, r), Y = p.mezcla(p.mezcla(1500, 1470, g), 1400, r), q = gente(c, IRIS, { x: 260, suelo: 2100, alto: 980, pose: "quieto", cara: r > 0.7 ? "feliz" : "contento", mira: 1, giro: 0.05 * w, t, manoD: [X, Y] }); e.objeto(c, (c) => { e.caja(c, -200, 1740, 1500, 70, 24, "#fff"); e.caja(c, 460, 1810, 160, 600, 10, "#e3e8f5"); for (let i = 0; i < 7; i++) if (i !== 1 || g < 0.9) { c.save(); c.translate(500 + i * 27, 1590); c.rotate(-0.2 + i * 0.065); e.caja(c, -14, -130 - (i % 3) * 20, 28, 190, 6, "#ffd86a", { grosor: 7 }); c.restore(); } e.pieza(c, (h) => p.poligonoRedondo(h, [[470, 1560], [690, 1560], [660, 1745], [500, 1745]], 14), "#e0342f"); }); if (g > 0.5) e.objeto(c, (c) => { c.save(); c.translate(q.manoD[0] + 14, q.manoD[1] - 90); c.rotate(0.15 + 0.1 * Math.sin(t * 13)); c.scale(1.5, 1.5); e.caja(c, -30, -90, 60, 190, 10, "#ffd86a"); ojos(c, 0, -30, 0.42, t, { boca: "o", cejas: -1 }); c.restore(); e.bola(c, q.manoD[0], q.manoD[1], 46, "#eeb083"); }); if (t > PIDE - 0.05) bocadillo(c, 500, 800, t < PORQUE - 0.05 ? "Can I have a fry..." : "...because I want a fry?", t < PORQUE - 0.05 ? 88 : 66, p.rebota(p.rango(t, t < PORQUE - 0.05 ? PIDE - 0.05 : PORQUE - 0.05, (t < PORQUE - 0.05 ? PIDE : PORQUE) + 0.13)), { ang: 0.012 * w });
  });
}
