// «And don’t pick it up, either. Nobody has ever walked calmly with a pan on fire.» Samir corre por la casa con la sartén en llamas; cada mueble por el que pasa se enciende.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fondo, gente, letrero, llama, ojos, polvo, sarten, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", COGE = f.en("pick"), CALMA = f.en("calmly");
export function pinta(c, t) {
  const go = t > f.en("nobody") - 0.15, v = go ? (t - f.en("nobody") + 0.15) * 760 : 0, b = go ? 26 * Math.abs(Math.sin(t * 12)) : 0;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [COGE, 1.1], [f.en("nobody"), 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    fondo(c, "#ffe0a8", "#ffd99b", 1880, "#c98a5c"); for (let i = 0; i < 5; i++) { const x = ((i * 560 + 700 - v) % 2800 + 2800) % 2800 - 700; e.objeto(c, (c) => { if (i % 2) { e.caja(c, x - 130, 1560, 260, 320, 24, "#4cc2ac"); e.caja(c, x - 170, 1700, 340, 180, 40, "#5cd2bc"); } else { e.caja(c, x - 14, 1300, 28, 570, 8, "#8a5a34"); e.pieza(c, (g) => p.poligono(g, [[x - 70, 1180], [x + 70, 1180], [x + 120, 1330], [x - 120, 1330]]), "#ff7ab0"); e.caja(c, x - 90, 1860, 180, 30, 10, "#8a5a34"); } }); if (go && x < 480) llama(c, x, i % 2 ? 1580 : 1200, 230, t + i, { cara: 0 }); } const x = 430; sombra(c, x, 1996, 180); if (go) polvo(c, x - 150, 1980, 200, (t * 2.6) % 1, { dir: -1 }); llama(c, x + 330, 1560 - b, 420, t, { mira: -0.6, boca: "risa", ancho: 0.8 }); sarten(c, x + 330, 1550 - b, 0.6, t, { lado: -1, ang: go ? 0.09 * Math.sin(t * 14) : 0 }); gente(c, SAMIR, { x, suelo: 1990 - b, alto: 860, pose: go ? "corre" : "quieto", ritmo: 1.5, cara: go ? "grito" : "duda", mira: 0.9, t, manoI: [x + 100, 1600 - b], manoD: [x + 160, 1575 - b] }); if (t > CALMA - 0.15) letrero(c, 540, 850, "calmly.", 140, { k: p.rebota(p.rango(t, CALMA - 0.15, CALMA + 0.05)), ang: -0.03 });
  });
}
