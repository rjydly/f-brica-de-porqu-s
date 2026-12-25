// «She told her parents. They told everybody. And about a hundred people lived.» El aviso salta de boca en boca, «RUN!»; en la azotea del hotel todos levantan a la niña.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, NENA, NORA, SAMIR, TEO, bocadillo, confeti, gente, letrero, playa } from "../comun.js";
const f = voz.frase(12);
export const empieza = "she@12", PADRES = f.en("parents"), TODOS = f.en("everybody"), CIEN = f.en("hundred");
export function pinta(c, t) {
  const n = t > CIEN - 0.6, w = Math.sin(t * 6), b = Math.abs(Math.sin(t * 7));
  p.pantalla(c, { x: 540, y: 1150, zoom: n ? p.recorrido([[CIEN - 0.6, 1.1], [CIEN, 1], [f.hasta + 0.4, 1.06]])(t) : p.recorrido([[f.desde, 1.08], [TODOS, 1]])(t) }, () => {
    if (!n) { playa(c, t, { fuga: 0.7 }); const G = [[NENA, 160, 600, f.desde], [NORA, 390, 760, PADRES - 0.1], [SAMIR, 650, 760, PADRES + 0.1], [BRUNO, 910, 720, TODOS]]; G.forEach(([q, x, a, T], i) => { const on = t > T; gente(c, q, { x, suelo: 2030 - (on ? 40 * p.latido(t, T + 0.1, 0.3) : 0), alto: a, pose: on ? "arriba" : "quieto", cara: on ? "grito" : "normal", mira: i === 3 ? -1 : 1, giro: 0.04 * Math.sin(t * 6 + i), t: t + i }); if (on) bocadillo(c, [200, 330, 700, 860][i], 2030 - a - 110 - (i % 2) * 190, ["wave!", "wave!", "WAVE!", "WAVE?!"][i], 62 + i * 8, p.rebota(p.rango(t, T, T + 0.15)), { lado: i % 2 ? 1 : -1 }); }); return; }
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#2f9fd8"; c.fillRect(-900, 1500, 2900, 1800); c.fillStyle = "#5fc0ee"; for (let i = 0; i < 14; i++) { p.circulo(c, -100 + i * 100 + 20 * Math.sin(t * 3 + i), 1900 + (i % 3) * 60, 60); c.fill(); } e.objeto(c, (c) => { e.caja(c, 60, 1700, 960, 900, 10, "#fff3d6"); e.caja(c, 20, 1650, 1040, 70, 14, "#ff8f5c"); for (let i = 0; i < 4; i++) e.caja(c, 130 + i * 225, 1790, 140, 150, 10, "#7fc9ff"); }); [[ABUELO, 140], [LOLA, 330], [TEO, 750], [IRIS, 930]].forEach(([q, x], i) => gente(c, q, { x, suelo: 1660 - 26 * Math.abs(Math.sin(t * 7 + i)), alto: 560, pose: "arriba", cara: "feliz", mira: x < 540 ? 1 : -1, giro: 0.05 * Math.sin(t * 6 + i), t: t + i })); [[NORA, 460], [SAMIR, 620]].forEach(([q, x], i) => gente(c, q, { x, suelo: 1660, alto: 540, pose: "arriba", cara: "contento", mira: 0, t: t + i })); gente(c, NENA, { x: 540, suelo: 1190 - 60 * b, alto: 440, pose: "arriba", cara: "contento", giro: 0.1 * w, t }); confeti(c, 540, 1000, t, CIEN); letrero(c, 540, 1960, "about 100 people", 100, { fondo: "#3fbf7f", color: "#fff", k: p.rebota(p.rango(t, CIEN - 0.1, CIEN + 0.1)), ang: -0.02 });
  });
}
