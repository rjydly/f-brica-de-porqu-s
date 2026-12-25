// «And here’s the strange part. The people with less power laughed more even when nobody was watching.» Nora, sola ante una tele, mira a los lados y se parte de risa; una planta, con cara, lo ve todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, fondo, gente, jajas, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", RARO = f.en("strange"), RIE = f.en("laughed"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const n = t > RIE - 0.1, w = Math.sin(t * 5), b = n ? 22 * Math.abs(Math.sin(t * 9)) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [RARO, 1.08], [RIE, 1], [NADIE, 1.03], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#4a4f90", "#52589c", 1880, "#363a70"); c.fillStyle = `rgba(160,220,255,${0.16 + 0.04 * w})`; p.circulo(c, 250, 1560, 520); c.fill(); e.objeto(c, (c) => { e.caja(c, 60, 1780, 340, 180, 14, "#8a5a34"); e.caja(c, 30, 1400, 400, 390, 34, "#2b2038"); e.caja(c, 62, 1432, 336, 300, 20, "#9fe0ff"); }); c.save(); c.beginPath(); c.roundRect(68, 1438, 324, 288, 16); c.clip(); gente(c, { ...TEO, ropa: "#ffb52e" }, { x: 230, suelo: 1890, alto: 420, pose: "senala", cara: "contento", mira: 0.6, giro: 0.05 * w, t, manoD: [345, 1610 + 12 * w] }); c.restore(); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[880, 1720], [1060, 1720], [1030, 1950], [910, 1950]]), "#ff8f5c"); for (const [a, l] of [[-0.7, 200], [-0.2, 260], [0.3, 240], [0.8, 180]]) { c.save(); c.translate(970, 1720); c.rotate(a + 0.03 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-60, -l * 0.6, 0, -l); g.quadraticCurveTo(60, -l * 0.6, 0, 0); g.closePath(); }, "#5cb87a"); c.restore(); } }); ojos(c, 970, 1810, 0.66, t, { boca: n ? "o" : "raya", mira: -0.9, cejas: n ? -0.5 : 0 }); sombra(c, 660, 1996, 190); gente(c, NORA, { x: 660, suelo: 1990 - b, alto: 900, pose: n ? "boca" : "quieto", cara: n ? "contento" : "duda", mira: n ? -0.5 : Math.sin(t * 4) > 0 ? 0.9 : -0.9, giro: n ? 0.09 * Math.sin(t * 9) : 0.02 * w, t }); if (n) jajas(c, 660, 1200, t, { n: 4, ancho: 500, alto: 280, tam: 90 }); if (t > NADIE - 0.15) letrero(c, 540, 895, "nobody here", 116, { k: p.rebota(p.rango(t, NADIE - 0.15, NADIE + 0.05)), ang: -0.03 }); void tira;
  });
}
