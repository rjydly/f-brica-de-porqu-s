// «The metal is a thief. It steals the heat from your tongue. Very, very fast.» La farola, con antifaz, mete llamitas en un saco a toda velocidad; la lengua tiembla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { calle, calor, farola, lenguaP, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "the@3", LADRON = f.en("thief"), ROBA = f.en("steals"), RAPIDO = f.en("fast");
export function pinta(c, t) {
  const g = t > ROBA - 0.2, v = t > f.en("very") ? 2.6 : 1.3, w = Math.sin(t * 26), S = 0.8 + 0.4 * p.rango(t, ROBA, f.hasta);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [LADRON, 1], [ROBA, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    calle(c, t, { a: "#4a5aa8", b: "#5668b8" }); sombra(c, 300, 2004, 190); lenguaP(c, 300 + (g ? 5 * w : 0), 2000, 1.25, t, { boca: g ? "o" : "raya", cejas: g ? -0.9 : 0, mira: 0.8 }); sombra(c, 790, 2004, 150); farola(c, 790, 2000, 1.1, t, { antifaz: 1, boca: "risa", cejas: 0.8, mira: g ? -0.7 : 0.7 * Math.sin(t * 5), ang: 0.02 * Math.sin(t * 8) }); if (g) { for (let i = 0; i < 5; i++) { const q = (t * v * 0.8 + i / 5) % 1; calor(c, p.mezcla(330, 900, q), 1640 - 330 * Math.sin(q * 3.14) + 160 * q, 0.75 * (1 - 0.35 * q), t, { boca: "o", cejas: -0.8, mira: -0.6 }); } } e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(930 - 60 * S, 1790); h.quadraticCurveTo(930 - 170 * S, 2030, 930, 2040); h.quadraticCurveTo(930 + 170 * S, 2030, 930 + 60 * S, 1790); h.closePath(); }, "#c9a878"); tira(c, [800, 1640, 900, 1700, 925, 1790], 32, "#7a88b0"); e.caja(c, 930 - 70 * S, 1770, 140 * S, 36, 14, "#8a5a34"); }); c.globalAlpha = 0.6; calor(c, 930, 1990, 0.8, t, { boca: "mal" }); c.globalAlpha = 1; letrero(c, 540, 870, g ? "mine now" : "THIEF", 130, { fondo: g ? "#ff8a3c" : "#2b2a45", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, g ? ROBA - 0.1 : LADRON - 0.2, (g ? ROBA - 0.1 : LADRON - 0.2) + 0.2)), ang: -0.03 }); void RAPIDO;
  });
}
