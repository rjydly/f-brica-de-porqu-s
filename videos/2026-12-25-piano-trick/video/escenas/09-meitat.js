// «And then, the zoo. Fifty percent.» El mono vuelve a asomar con su carpeta; tres de los seis levantan la mano; el mono, eufórico.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { clase, confeti, fondo, letrero, mono, rayos, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", ZOO = f.en("zoo"), MITAD = f.en("fifty");
export function pinta(c, t) {
  const n = t > MITAD - 0.15, k = p.llega(p.rango(t, f.desde - 0.3, f.desde + 0.15)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [ZOO, 1.08], [MITAD - 0.15, 1.1], [MITAD, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { rayos(c, t, "#a5e0b0", "#98d8a5", 1600); c.fillStyle = "#5cb870"; c.fillRect(-900, 1930, 2900, 900); const x = p.mezcla(1400, 540, k); sombra(c, x, 1996, 230); mono(c, x, 1990 - 16 * Math.abs(w), 1.35, t, { boca: "feliz", cejas: -0.7, mira: -0.4 }); if (t > ZOO - 0.2) letrero(c, 540, 870, "one tiny day?", 108, { k: p.rebota(p.rango(t, ZOO - 0.2, ZOO)), ang: 0.03 }); return; } fondo(c, "#ffe0b8", "#ffd9aa", 1420, "#d9a066"); mono(c, 540, 1420 - 30 * Math.abs(w), 0.62, t, { brazos: 1, boca: "risa" }); c.save(); c.translate(108, 430); c.scale(0.8, 0.8); clase(c, t, (i) => i % 2 === 1, (i) => ({ cara: "feliz", mira: 0 })); c.restore(); letrero(c, 540, 870, "50%", 170, { fondo: "#8fe05c", k: p.rebota(p.rango(t, MITAD - 0.12, MITAD + 0.08)), ang: -0.04 }); confeti(c, 540, 1200, t, MITAD, { n: 26, fuerza: 700 });
  });
}
