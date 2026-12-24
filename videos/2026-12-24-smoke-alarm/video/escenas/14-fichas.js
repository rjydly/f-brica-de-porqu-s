// «Touch. Crawl. Close. Wave.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aGatas, fichas, puerta, rayos } from "../comun.js";
import { mano } from "./02-toca.js";
const f = voz.frase(14);
export const empieza = "touch@14", TODAS = ["touch", "crawl", "close", "wave"].map((w) => f.en(w));
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f4aa8", "#4a56b8"); fichas(c, t, [{ T: TODAS[0], dice: "TOUCH", color: "#ff9d3c", icono: (c, t) => { c.save(); c.beginPath(); c.rect(-200, -170, 400, 300); c.clip(); mano(c, 10 * Math.sin(t * 7), 30, 0.56, t, { boca: "feliz" }); c.restore(); } }, { T: TODAS[1], dice: "CRAWL", color: "#4cc9f0", icono: (c, t) => aGatas(c, -20, 110, 0.4, t) }, { T: TODAS[2], dice: "CLOSE", color: "#ff5c6c", icono: (c, t) => puerta(c, 0, 120, 0.26, t, { abre: 0.35 + 0.35 * Math.sin(t * 6) }) }, { T: TODAS[3], dice: "WAVE", color: "#a06bff", icono: (c, t) => { const a = -1.57 + 0.5 * Math.sin(t * 8); c.save(); c.rotate(a + 1.57); c.fillStyle = "#fff6b8"; p.poligono(c, [[-34, -10], [34, -10], [96, -140], [-96, -140]]); c.fill(); e.caja(c, -26, 0, 52, 120, 14, "#ffd23c"); e.caja(c, -42, -24, 84, 44, 12, "#2b2a45"); c.restore(); } }]);
  });
}
