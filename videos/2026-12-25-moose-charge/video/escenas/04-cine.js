// «In Alaska, moose hurt more people than bears. And nobody makes a movie about it.» Podio: el alce, primero; luego una alfombra roja solo para el oso, con gafas de sol; el alce, detrás de la valla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alce, estallido, letrero, oso, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "in@4", MAS = f.en("more"), OSOS = f.en("bears"), PELI = f.en("movie");
export function pinta(c, t) {
  const n = t > f.en("nobody") - 0.2, k = p.rebota(p.rango(t, MAS - 0.2, MAS + 0.05)), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.06], [MAS, 1], [f.en("nobody") - 0.2, 1.05], [PELI, 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    if (!n) { rayos(c, t, "#5b6cff", "#6b7bff", 1300); e.objeto(c, (c) => { e.caja(c, 60, 1700, 480, 500, 14, "#ffd23f"); e.caja(c, 540, 1880, 480, 400, 14, "#c9cfe0"); }); texto(c, 300, 1830, "1", 190, { color: "#1f1b3d" }); texto(c, 780, 1990, "2", 170, { color: "#1f1b3d" }); alce(c, 290, 1704, 0.62, t, { cara: "feliz" }); oso(c, 800, 1884, 0.86, t, { cara: "enfado" }); if (t > MAS - 0.2) letrero(c, 540, 850, "people hurt / year", 96, { k, ang: -0.02 }); return; }
    c.fillStyle = "#2a1f5c"; c.fillRect(-900, -900, 2900, 3700); for (const [x, a] of [[80, -0.35], [1000, 0.35]]) { c.save(); c.translate(x, 2000); c.rotate(-a + 0.12 * Math.sin(t * 2 + x)); c.fillStyle = "rgba(255,227,120,0.22)"; p.poligono(c, [[-30, 0], [30, 0], [190, -1380], [-190, -1380]]); c.fill(); c.restore(); } e.objeto(c, (c) => { e.caja(c, 90, 780, 900, 330, 24, "#ff5c8a"); for (let i = 0; i < 12; i++) { e.bola(c, 130 + i * 74.5, 812, 14, (i + Math.floor(t * 6)) % 2 ? "#ffe04a" : "#fff"); e.bola(c, 130 + i * 74.5, 1078, 14, (i + Math.floor(t * 6)) % 2 ? "#fff" : "#ffe04a"); } }); texto(c, 540, 950, "BEAR 7", 190, { color: "#fff", contorno: "#1f1b3d" }); c.fillStyle = "#e8233f"; p.poligono(c, [[430, 1500], [860, 1500], [1100, 2500], [300, 2500]]); c.fill(); oso(c, 660, 1990, 1.1, t, { gafas: 1 }); alce(c, 60, 2160, 0.62, t, { cara: "enfado", baja: 0 }); e.objeto(c, (c) => { for (const x of [60, 390]) { e.caja(c, x - 18, 1800, 36, 360, 14, "#ffd23f"); e.bola(c, x, 1790, 32, "#ffd23f"); } }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 44; c.lineCap = "round"; c.beginPath(); c.moveTo(60, 1840); c.quadraticCurveTo(225, 1990 + 12 * w, 390, 1840); c.stroke(); c.strokeStyle = "#a06bff"; c.lineWidth = 26; c.stroke(); for (let i = 0; i < 3; i++) { const q = (t * 2.2 + i / 3) % 1; if (q < 0.25) { c.fillStyle = "#fff"; p.estrella(c, 420 + ((i * 263) % 560), 1300 + i * 90, 4, 90 * (1 - q * 3), 20, 0.4); c.fill(); } }
  });
}
