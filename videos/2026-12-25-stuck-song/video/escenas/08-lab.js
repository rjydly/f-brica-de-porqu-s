// «In England, researchers tested it. Ninety-eight people, one very catchy song, and gum.» Laboratorio: tres voluntarios con auriculares mascan a la vez; Samir, con libreta; el contador llega a 98.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, fondo, gente, letrero, notitas, ojos, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "in@8", PRUEBA = f.en("tested"), GENTE = f.en("people"), PEGADIZA = f.en("catchy"), CHICLE = f.en("gum");
export function pinta(c, t) {
  const n = Math.round(98 * p.rango(t, f.en("ninety-eight") - 0.2, GENTE)), m = Math.sin(t * 10), g = t > CHICLE - 0.2;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [GENTE, 1], [PEGADIZA, 1.03], [CHICLE, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#d9f0f4", "#cde8ee", 1880, "#9cc4d0"); e.objeto(c, (c) => { e.caja(c, 60, 1080, 220, 26, 8, "#aeb9cc"); for (const [x, col] of [[90, "#ff4f9a"], [160, "#4cc3ff"], [230, "#8fe05c"]]) e.pieza(c, (h) => p.poligono(h, [[x - 12, 990], [x + 12, 990], [x + 34, 1078], [x - 34, 1078]]), col); }); if (t > PEGADIZA - 0.5) notitas(c, 540, 1360, t, { alto: 300, ancho: 860, n: 7 }); [[BRUNO, 210, 0], [LOLA, 540, 1], [IRIS, 870, 2]].forEach(([Q, x, i]) => { sombra(c, x, 1996, 140); const r = gente(c, Q, { x, suelo: 1990 + 5 * m, alto: 760, pose: i === 1 ? "jarras" : "quieto", cara: t > PEGADIZA ? (g ? "feliz" : "contento") : "normal", mira: 0.5 * Math.sin(t * 2 + i), giro: (t > PEGADIZA ? 0.07 : 0.02) * Math.sin(t * 7), t }), [a, b] = r.cabeza, R = r.radio; c.lineCap = "round"; for (const [col, W] of [["#1f1b3d", 30], ["#ffd23f", 16]]) { c.strokeStyle = col; c.lineWidth = W; c.beginPath(); c.arc(a, b, R * 1.08, 3.35, 6.07); c.stroke(); } e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, a + q * R * 1.06 - 24, b - 34, 48, 100, 20, "#ffd23f"); }); if (g) { const k = p.rebota(p.rango(t, CHICLE - 0.2 + i * 0.05, CHICLE + i * 0.05)) * (34 + 8 * m); if (k > 1) { c.fillStyle = "#ff9ac6"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 8; p.circulo(c, r.boca[0], r.boca[1], k); c.fill(); c.stroke(); } } }); if (t > f.en("ninety-eight") - 0.2) letrero(c, 540, 860, `${n} people`, 124, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.en("ninety-eight") - 0.2, f.en("ninety-eight"))), ang: -0.03 }); void ojos; void PRUEBA;
  });
}
