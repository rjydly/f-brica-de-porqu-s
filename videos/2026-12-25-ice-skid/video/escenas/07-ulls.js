// «Because your hands follow your eyes. Look at the tree, and you’ll meet the tree.» Dos ojos tiran de dos manos con una cuerda, como de un perro; luego, coche y árbol, frente a frente: encantado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, arbol, bocadillo, coche, gente, hielera, letrero, ojos, rayos, tira } from "../comun.js";
const f = voz.frase(7);
export const empieza = "because@7", MANOS = f.en("hands"), OJOS = f.en("eyes"), MIRA = f.en("look"), CONOCE = f.en("meet");
export function pinta(c, t) {
  const g = t > MIRA - 0.12, w = Math.sin(t * 8), u = p.rango(t, MIRA, CONOCE);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [OJOS, 1], [MIRA - 0.12, 1.04], [CONOCE, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!g) { rayos(c, t, "#ffe0c2", "#ffd6b0", 1550); c.fillStyle = "#e0a878"; c.fillRect(-900, 1960, 2900, 900); const X = 700 + 40 * Math.sin(t * 2.2); for (const q of [0, 1]) { const hx = 230 + q * 170 + 20 * w, hy = 1780 + q * 60; c.strokeStyle = "#e8334f"; c.lineWidth = 14; c.beginPath(); c.moveTo(hx + 40, hy - 40); c.quadraticCurveTo((hx + X) / 2, 1720 + 26 * w, X - 130 + q * 120, 1560); c.stroke(); e.objeto(c, (c) => { for (let i = 0; i < 4; i++) tira(c, [hx - 50 + i * 34, hy, hx - 62 + i * 40 + 8 * Math.sin(t * 16 + i * 1.5), hy + 120], 32, "#7d4b32"); tira(c, [hx - 50, hy - 20, hx - 110, hy - 50], 32, "#7d4b32"); e.bola(c, hx, hy - 20, 74, "#7d4b32"); }); } e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, [X + q * 110, 1600, X + q * 110 + 60 * w * q, 1970], 40, "#3f6fd9"); e.bola(c, X + q * 110 + 60 * w * q, 1980, 40, "#ffb52e"); } }); ojos(c, X, 1470, 2.9, t, { boca: null, mira: 0.8 }); if (t > OJOS - 0.4) letrero(c, 540, 870, "this way!", 124, { k: p.rebota(p.rango(t, OJOS - 0.4, OJOS - 0.2)), ang: -0.03 }); return; }
    hielera(c, t, { avance: 500 * u }); arbol(c, 850, 2030, 0.98, t, { boca: "risa", mira: -0.9, manoI: [-250 - 60 * u, -300 + 20 * w], manoD: [230, -480] }); const x = p.mezcla(-80, 330, p.llega(u)); coche(c, x, 2050, 0.82, t, { ang: 0.05 * w, gira: 0, boca: "o", cejas: -0.9, mira: 0.9, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "quieto", cara: "susto", mira: 0.9, t }) }); bocadillo(c, 620, 870, "nice to meet you", 88, p.rebota(p.rango(t, CONOCE - 0.15, CONOCE + 0.05)), { ang: -0.02, lado: 1 });
  });
}
