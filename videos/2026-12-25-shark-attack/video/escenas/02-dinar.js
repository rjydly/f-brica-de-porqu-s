// «That can work with a grizzly. A shark just thinks lunch stopped moving.» El oso olisquea a Iris, tumbada, y se va; en el mar, el tiburón se pone la servilleta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, gente, letrero, mar, ojos, sombra, tibu, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "that@2", OSO = f.en("grizzly"), COMIDA = f.en("lunch"), QUIETA = f.en("moving");
const tumbada = (c, x, y, s, t) => p.persona(c, e, { x, suelo: y, alto: s, quien: IRIS, pose: "tumbado", cara: "dormido", t });
export function pinta(c, t) {
  const n = t > f.en("shark") - 0.2, w = Math.sin(t * 5), v = p.suaviza(p.rango(t, OSO, f.en("shark") - 0.2));
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.05], [OSO, 1], [f.en("shark"), 1.02], [COMIDA, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { c.fillStyle = "#a8dcf0"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#4fa36a"; for (let i = 0; i < 7; i++) { p.poligono(c, [[-100 + i * 200, 1660], [20 + i * 200, 1180 + (i % 2) * 90], [140 + i * 200, 1660]]); c.fill(); } c.fillStyle = "#7ed06a"; c.fillRect(-900, 1640, 2900, 1700); const x = p.mezcla(300, 60, v), d = v > 0 && v < 1 ? 1 : 0; sombra(c, x, 1910, 300); e.objeto(c, (c) => { for (const [q, i] of [[-190, 0], [-90, 1], [120, 2], [210, 3]]) tira(c, [x + q, 1720, x + q + d * 34 * Math.sin(t * 10 + i * 2), 1890], 92, "#7a5236"); e.pieza(c, (g) => p.ovalo(g, x, 1610, 310, 190), "#8a5f40"); const hx = x + (v > 0.05 ? -250 : 260), hy = (v > 0.05 ? 1480 : 1600 + 12 * w); for (const q of [-1, 1]) e.bola(c, hx + q * 90, hy - 110, 42, "#8a5f40"); e.bola(c, hx, hy, 132, "#8a5f40"); e.pieza(c, (g) => p.ovalo(g, hx + (v > 0.05 ? -30 : 30), hy + 48, 76, 56), "#d9b48c"); e.bola(c, hx + (v > 0.05 ? -44 : 44), hy + 22, 26, "#2b2a45"); ojos(c, hx, hy - 40, 0.9, t, { boca: null, cejas: v > 0.05 ? 0 : 0.3, mira: v > 0.05 ? -0.7 : 0.7, miraY: 0.5 }); }); sombra(c, 760, 1960, 260); tumbada(c, 720, 1950, 580, t); if (t > OSO - 0.15) letrero(c, 540, 850, "bored bear", 116, { k: p.rebota(p.rango(t, OSO - 0.15, OSO + 0.05)), ang: -0.03 }); return; }
    mar(c, t); const s = t > COMIDA - 0.2; tibu(c, 330, 1420 + 14 * w, 0.95, t, { servilleta: s ? 1 : 0, cara: "feliz", cejas: s ? 0.4 : 0, miraY: 0.6, abre: s ? 0.35 + 0.25 * Math.abs(Math.sin(t * 6)) : 0 }); tumbada(c, 740, 1880 + 16 * Math.sin(t * 3), 560, t); burbujas(c, 940, 1720, t, { alto: 300 }); if (s) letrero(c, 600, 860, "table for one", 104, { fondo: "#ffd23f", k: p.rebota(p.rango(t, COMIDA - 0.2, COMIDA)), ang: -0.03 }); e.objeto(c, (c) => { if (s) for (const [q, i] of [[110, 0], [180, 1]]) { tira(c, [q, 1700, q, 1840], 14, "#d8dfec"); if (i) e.pieza(c, (g) => p.poligono(g, [[q - 8, 1720], [q + 24, 1700], [q + 8, 1580]]), "#d8dfec"); else for (const z of [-16, 0, 16]) tira(c, [q + z, 1700, q + z, 1630], 9, "#d8dfec"); } });
  });
}
