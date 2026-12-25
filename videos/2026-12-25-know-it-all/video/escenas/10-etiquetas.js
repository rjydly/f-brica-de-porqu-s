// «Because your brain mixes up two things. I’ve seen it. And I understand it.» Dos cajones, SEEN y UNDERSTOOD; llega el váter y el cerebro, feliz, lo tira al que no es.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cerebro, estallido, letrero, rayos, vater } from "../comun.js";
const f = voz.frase(10);
export const empieza = "because@10", VISTO = f.en("seen"), ENTIENDO = f.en("understand");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, VISTO - 0.2, VISTO + 0.2)), v = p.rango(t, ENTIENDO - 0.45, ENTIENDO), w = Math.sin(t * 6), k = [VISTO, ENTIENDO].map((T, i) => p.rebota(p.rango(t, f.desde + 0.2 + i * 0.2, f.desde + 0.4 + i * 0.2))), x = p.mezcla(p.mezcla(-150, 270, u), 800, v), y = p.mezcla(p.mezcla(1350, 1690, u), 1740, v) - 330 * Math.sin(Math.PI * v);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [VISTO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#4b5bd6", "#5767e0", 1100); cerebro(c, 540, 1100 + 10 * w, 1.15, t, { boca: v >= 1 ? "risa" : v > 0 ? "listo" : "feliz", mira: v > 0.3 ? 0.8 : u > 0.2 ? -0.8 : Math.sin(t * 4), miraY: 0.6, brazos: [[-250, v > 0 && v < 1 ? 120 : 210 + 12 * w], [250, v > 0 && v < 1 ? 60 : 210 - 12 * w]] }); e.objeto(c, (c) => { for (const [i, X] of [[0, 270], [1, 800]]) if (k[i] > 0.02) e.caja(c, X - 215 * k[i], 1640, 430 * k[i], 60, 10, i ? "#2f9e6a" : "#c9771f"); }); if (u > 0) vater(c, x, y + 50, 0.42, t, { boca: v > 0 && v < 1 ? "o" : "feliz", mira: 0.4 }); [[270, "I'VE SEEN IT", "#ff9d3c", 66], [800, "I GET IT", "#3fbf7f", 88]].forEach(([X, d, col, s], i) => { if (k[i] <= 0.02) return; e.objeto(c, (c) => e.caja(c, X - 230 * k[i], 1690, 460 * k[i], 300, 24, col)); letrero(c, X, 1840, d, s, { k: k[i], ang: i ? 0.03 : -0.03 }); }); estallido(c, 800, 1640, 320, p.rango(t, ENTIENDO, ENTIENDO + 0.2), "#ffe04a");
  });
}
