// «Because the train is going to hit the car. And the car is going to fly forward. In pieces. Right where you were running.» El tren golpea el coche vacío, que sale disparado hacia delante, en trozos, justo por donde corrían.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dalt, trenD, cotxeD, roda, estallido, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "because@9", XOC = f.en("hit"), VOLA = f.en("fly"), TROSSOS = f.en("pieces"), AQUI = f.en("right");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [XOC, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dalt(c, t); const a = p.rango(t, f.desde - 0.2, XOC + 0.1), u = p.rango(t, XOC + 0.1, AQUI), s = p.latido(t, XOC + 0.12, 0.5); c.save(); c.translate(18 * s * Math.sin(t * 80), 0); const y = 1515 + 560 * p.llega(u); trenD(c, p.mezcla(960, 1430, a * a) + 380 * p.llega(u)); const X = 540 + 60 * Math.sin(u * 4); cotxeD(c, X, Math.max(1515, y), 7 * p.llega(u), 1 - 0.12 * u); if (u > 0) for (let i = 0; i < 14; i++) { const q = p.llega(p.rango(t, XOC + 0.12, TROSSOS + 0.7 + (i % 4) * 0.2)), g = 1.57 + ((i * 37) % 13 - 6) * 0.13, L = 300 + (i * 53) % 420; c.save(); c.translate(540 + L * q * Math.cos(g), 1560 + L * q * Math.sin(g)); c.rotate(q * (6 + i)); if (i % 4 === 0) roda(c, 0, 0, 34, 0); else e.objeto(c, (c) => e.caja(c, -34, -20, 68, 40, 8, ["#ffd23f", "#c9cfe0", "#cdeeff"][i % 3], { grosor: 6 })); c.restore(); } estallido(c, 540, 1500, 330, p.rango(t, XOC + 0.08, XOC + 0.6)); c.restore(); const m = t > AQUI - 0.1; if (m) { const k = entra(t, AQUI - 0.05); c.strokeStyle = "#ff3b4e"; c.lineWidth = 22; c.setLineDash([56, 34]); c.lineDashOffset = -t * 90; p.circulo(c, 540, 1930, 250 * k); c.stroke(); c.setLineDash([]); } const i = m ? 2 : t > VOLA - 0.2 ? 1 : 0; letrero(c, 540, 850, ["CRASH", "it FLIES forward", "you were HERE"][i], [180, 106, 116][i], { fondo: ["#ffd23f", "#fff", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [XOC + 0.05, VOLA - 0.15, AQUI - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
