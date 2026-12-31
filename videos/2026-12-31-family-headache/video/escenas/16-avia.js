// «That night, you all sleep at grandma's. And your dad holds the dog like a baby.» Todos en casa de la abuela; el padre acuna al perro como a un bebé.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, PETIT, PARE, AVIA, gos, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "that@16", NIT = f.en("night"), AVIA2 = f.en("grandma's"), GOS = f.en("dog"), BEBE = f.en("baby");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GOS, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#b08ad0", "#a982c9", 2040, "#7a5a9c"); e.objeto(c, (c) => { for (const [x, y, w2, h] of [[120, 1040, 170, 200], [820, 1020, 180, 220]]) { e.caja(c, x, y, w2, h, 10, "#ffd23f"); e.caja(c, x + 22, y + 22, w2 - 44, h - 44, 6, "#fff"); } }); corazones(c, 205, 1200, t, { n: 2, ancho: 60, alto: 60, tam: 50 }); const n = t > f.en("and") - 0.1, b = 10 * Math.sin(t * 2.4); [[AVIA, 170, 800, "feliz"], [PETIT, 370, 620, "contento"], [JO, 900, 840, n ? "duda" : "feliz"]].forEach(([Q, x, H, car], i) => { sombra(c, x, 2106, 130); gente(c, Q, { x, suelo: 2100, alto: H, pose: i ? "quieto" : "jarras", cara: car, mira: i === 2 ? -0.8 : 0.7, t: t + i }); }); sombra(c, 640, 2126, 190); const g = n ? 0.07 * Math.sin(t * 2.4) : 0; gente(c, PARE, { x: 640, suelo: 2120, alto: 980, pose: "quieto", cara: n ? "feliz" : "contento", miraY: 0.5, giro: g, t, manoI: [560, 1770 + b], manoD: [730, 1790 + b] }); if (n) { c.save(); c.translate(640, 1810 + b); c.rotate(-0.25 + g); gos(c, 0, 130, 0.42, t, {}); c.restore(); e.objeto(c, (c) => e.pieza(c, (h) => { h.beginPath(); h.moveTo(480, 1800 + b); h.quadraticCurveTo(640, 1900 + b, 810, 1790 + b); h.quadraticCurveTo(790, 1960 + b, 640, 1960 + b); h.quadraticCurveTo(500, 1960 + b, 480, 1800 + b); h.closePath(); }, "#ffb3cf")); } const i = n ? 1 : 0; letrero(c, 540, 850, n ? "who's a BABY?" : "GRANDMA'S house", n ? 124 : 104, { fondo: n ? "#ff9ec2" : "#ffd23f", k: entra(t, n ? BEBE - 0.4 : AVIA2 - 0.2), ang: n ? 0.03 : -0.03 });
  });
}
