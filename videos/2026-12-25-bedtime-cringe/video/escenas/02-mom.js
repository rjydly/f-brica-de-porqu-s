// «Lights off. You’re almost asleep. And your brain goes, hey. Remember when you called your teacher mom?» Se apaga la lámpara; el cerebro la toca en el hombro; la escena de clase: «mom?».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRP, NORA, bocadillo, cama, cerebro, fondo, gente, nit, ronca, texto, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "lights@2", APAGA = f.en("off"), HEY = f.en("hey"), RECUERDA = f.en("remember"), MAMA = f.en("mom");
const PROFE = { ...NORA, pelo: "mono", colorPelo: "#8a8fa8", ropa: "#3f9c78", franja: "#d6f5e4", pantalon: "#4a4a6a", gafas: true };
export function pinta(c, t) {
  const n = t > RECUERDA - 0.1, on = t < APAGA, k = p.llega(p.rango(t, HEY - 0.4, HEY)), w = Math.sin(t * 6), m = t > MAMA - 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [APAGA, 1], [HEY, 1.06], [RECUERDA - 0.1, 1.1], [RECUERDA, 1], [MAMA, 1.08], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!n) { nit(c, t); e.objeto(c, (c) => { tira(c, [130, 1880, 130, 1560], 22, "#c98a4c"); e.pieza(c, (g) => p.poligono(g, [[60, 1580], [200, 1580], [170, 1440], [90, 1440]]), on ? "#ffe27a" : "#8a80b8"); }); if (on) { c.fillStyle = "rgba(255,226,122,0.22)"; p.circulo(c, 130, 1520, 420); c.fill(); } cama(c, IRP, t, { x: 560, s: 1, cara: k > 0.9 ? "duda" : "dormido", mira: 0.7, y: 60 }); if (k <= 0) ronca(c, 700, 1380, t, texto); if (k > 0) cerebro(c, p.mezcla(1400, 890, k), 1640 + 6 * w, 140, t, { boca: "feliz", mira: -0.8, cejas: 0, brazos: [[-1.25, 0.1 + 0.18 * Math.sin(t * 16)], [1.1, 0.7]] }); if (t > HEY - 0.12) bocadillo(c, 700, 1130, "hey. hey.", 104, p.rebota(p.rango(t, HEY - 0.12, HEY + 0.05)), { ang: 0.03, lado: 1 }); return; } fondo(c, "#ffe9c2", "#ffe2b2", 1900, "#d9a066"); e.objeto(c, (c) => { e.caja(c, 90, 1000, 900, 420, 16, "#3f7f5c"); e.caja(c, 60, 1410, 960, 34, 8, "#c98a4c"); }); texto(c, 330, 1130, "2 + 2 =", 96, { color: "#e8fff2" }); gente(c, PROFE, { x: 780, suelo: 1980, alto: 860, pose: m ? "quieto" : "senala", cara: m ? "duda" : "feliz", mira: -0.7, giro: 0.02 * w, t }); gente(c, { ...IRP, ropa: "#ffd23f", franja: "#fff", pantalon: "#4c8dff" }, { x: 300, suelo: 2000, alto: 660, pose: m ? "boca" : "arriba", cara: m ? "susto" : "contento", mira: m ? 0 : 0.8, miraY: m ? 0 : -0.4, giro: m ? 0 : 0.06 * w, t }); if (m) { bocadillo(c, 330, 1210, "mom?", 134, p.rebota(p.rango(t, MAMA - 0.1, MAMA + 0.08)), { ang: -0.04, lado: -1 }); e.objeto(c, (c) => { for (let i = 0; i < 4; i++) { const x = 120 + i * 280, y = 2140 + 160 * (1 - p.rebota(p.rango(t, MAMA + 0.05 + i * 0.05, MAMA + 0.25 + i * 0.05))); e.bola(c, x, y, 118, ["#5a3a22", "#e8b04a", "#2b2a45", "#a8482a"][i]); } }); }
  });
}
