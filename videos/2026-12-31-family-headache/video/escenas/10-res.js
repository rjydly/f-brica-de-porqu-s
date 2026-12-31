// «Don't look for the leak. Don't get dressed. Don't pack anything.» Linterna, abrigo y maleta: los tres, tachados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, letrero, prohibido } from "../comun.js";
const f = voz.frase(10);
export const empieza = "don't@10", FUITA = f.en("leak"), VESTIR = f.en("dressed"), MALETA = f.en("pack");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ff9a7a", "#f59070", 2060, "#d9705a"); const L = [[FUITA, 540, 1250], [VESTIR, 290, 1760], [MALETA, 790, 1760]]; L.forEach(([T, x, y], i) => { const k = entra(t, T - 0.5); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(0.07 * Math.sin(t * 4 + i)); c.scale(k, k); if (i === 0) { c.fillStyle = "rgba(255,240,150,0.75)"; p.poligono(c, [[90, -50], [330, -140], [330, 140], [90, 50]]); c.fill(); e.objeto(c, (c) => { e.caja(c, -200, -44, 220, 88, 20, "#4c8dff"); e.pieza(c, (g) => p.poligonoRedondo(g, [[10, -44], [90, -76], [90, 76], [10, 44]], 10), "#2f6bd8"); }); } else if (i === 1) e.objeto(c, (c) => { tira(c, [-100, -120, -160, 80], 76, "#7a5cff"); tira(c, [100, -120, 160, 80], 76, "#7a5cff"); e.caja(c, -120, -170, 240, 360, 40, "#7a5cff"); e.caja(c, -10, -160, 20, 340, 6, "#5a3fd8"); for (let j = 0; j < 3; j++) e.bola(c, 34, -90 + j * 90, 14, "#ffd23f"); }); else e.objeto(c, (c) => { tira(c, [-60, -130, 0, -200, 60, -130], 26, "#8a5a3c"); e.caja(c, -190, -130, 380, 300, 34, "#c97a4a"); e.caja(c, -120, -130, 34, 300, 6, "#8a5a3c"); e.caja(c, 86, -130, 34, 300, 6, "#8a5a3c"); }); c.restore(); prohibido(c, x, y, 215, entra(t, T)); }); const i = t > MALETA - 0.4 ? 2 : t > VESTIR - 0.4 ? 1 : 0; letrero(c, 540, 850, ["don't LOOK for it", "don't get DRESSED", "don't PACK"][i], [102, 98, 138][i], { fondo: "#fff", k: entra(t, [FUITA - 0.3, VESTIR - 0.3, MALETA - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
