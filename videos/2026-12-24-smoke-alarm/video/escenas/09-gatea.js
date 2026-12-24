// «So you crawl. Under the smoke. All the way out.» Nora gatea a toda velocidad por el pasillo, con el humo rozándole el pelo y el ratón marcando el camino.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aGatas, humo, polvo, raton, rayas, sombra, techo, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "so@9", GATEA = f.en("crawl"), HUMO = f.en("under"), FUERA = f.en("out");
export function pinta(c, t) {
  const v = (t - f.desde) * 780, L = p.suaviza(p.rango(t, FUERA - 0.5, FUERA + 0.1));
  p.pantalla(c, { x: 540, y: 1190 + 8 * Math.abs(Math.sin(t * 13)), zoom: p.recorrido([[f.desde, 1.16], [GATEA, 1.04], [HUMO, 1.08], [FUERA, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    c.fillStyle = "#7a5a78"; c.fillRect(-900, -900, 2900, 2560); for (let i = 0; i < 6; i++) { const X = ((((i * 620 - v) % 3720) + 3720) % 3720) - 1100; e.objeto(c, (c) => { e.caja(c, X, 950, 330, 640, 12, i % 2 ? "#c98a52" : "#b5704a"); e.bola(c, X + 280, 1300, 24, "#ffc93c"); e.caja(c, X + 410, 1040, 150, 190, 10, "#ffe9c9"); }); } c.fillStyle = "#5a3f52"; c.fillRect(-900, 1590, 2900, 1500); c.fillStyle = "#6b4c62"; for (let i = 0; i < 14; i++) c.fillRect((((i * 260 - v) % 3640) + 3640) % 3640 - 1100, 1590, 130, 1500); if (L > 0) { c.save(); c.globalAlpha = L * 0.75; c.fillStyle = "#e6fbff"; p.poligono(c, [[1200, 800], [1200, 2000], [1200 - 640 * L, 2060], [1200 - 340 * L, 900]]); c.fill(); c.restore(); } techo(c, 1240, t, { a: 0.95 }); humo(c, 300 + 60 * Math.sin(t * 2), 1010, 0.9, t, { boca: "mal", cejas: 1, mira: 1, miraY: 1 }); rayas(c, t, { dir: -1, n: 7, y0: 1450, y1: 1850 }); for (const d of [0, 0.5]) polvo(c, 230, 1900, 200, (t * 2.4 + d) % 1, { dir: -1 }); sombra(c, 430, 1906, 300); aGatas(c, 400, 1900, 1, t, { cara: L > 0.5 ? "contento" : "listo" }); raton(c, 930 + 30 * Math.sin(t * 5), 1930, 0.9, t);
  });
}
