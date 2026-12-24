// «He walked straight into an ambush.» El general entra silbando en un bosque donde cada arbusto tiene ojos; se encienden todos a la vez y se queda clavado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, cara, romano, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "he@9", ANDA = f.en("straight"), TRAMPA = f.en("ambush");
export function pinta(c, t) {
  const ya = t > TRAMPA - 0.05, x = p.recorrido([[f.desde - 0.4, -120], [TRAMPA - 0.1, 540], [f.hasta + 0.6, 540]])(t), w = Math.sin(t * 9), [a, b] = tiembla(t, TRAMPA, 0.4, 26);
  p.pantalla(c, { x: 540 + a, y: 1060 + b, zoom: p.recorrido([[f.desde - 0.4, 1], [TRAMPA - 0.1, 1.1], [TRAMPA + 0.1, 1.2], [f.hasta + 0.7, 1.04]])(t) }, () => {
    c.fillStyle = ya ? "#1f3b52" : "#2f7a72"; c.fillRect(-900, -900, 2900, 2500); c.fillStyle = ya ? "#183044" : "#26685f"; for (let i = 0; i < 11; i++) c.fillRect(-300 + i * 170, -900, 70, 2500); c.fillStyle = ya ? "#1d4a3c" : "#3f8f5c"; c.fillRect(-900, 1560, 2900, 1500);
    const A = [[60, 1240, 190], [330, 1130, 170], [760, 1130, 180], [1010, 1260, 190], [540, 1010, 150], [120, 940, 130], [950, 930, 140]], bus = ([X, Y, R], i) => { const s = ya ? 12 * Math.sin(t * 30 + i) : 3 * Math.sin(t * 5 + i), k = p.rebota(p.rango(t, TRAMPA - 0.05 + i * 0.03, TRAMPA + 0.12 + i * 0.03)); e.objeto(c, (c) => { for (const [m, n, q] of [[-0.6, 0.15, 0.62], [0.6, 0.15, 0.62], [0, -0.25, 0.8], [0, 0.3, 0.8]]) e.bola(c, X + m * R + s, Y + n * R, R * q, i % 2 ? "#2fae66" : "#25a265"); }); if (ya) cara(c, X + s, Y, (R / 150) * k, t, { boca: "risa", mira: (540 - X) / 400, miraY: 0.6, cejas: 1 }); else if (Math.sin(t * 4 + i * 2) > 0.2) { c.fillStyle = "#fff"; for (const q of [-1, 1]) { p.ovalo(c, X + q * 34 + s, Y, 20, 9); c.fill(); } } }; A.slice(0, 7).reverse().forEach((o, i) => bus(o, i));
    sombra(c, x, 1846, 170); romano(c, GENERAL, { x, suelo: 1840, alto: 820, pose: ya ? "tiembla" : "camina", cara: ya ? "susto" : "contento", mira: ya ? Math.sin(t * 9) : 1, t }, { capa: -1 }); if (!ya) for (let i = 0; i < 2; i++) { const q = (t * 0.9 + i / 2) % 1; texto(c, x + 170, 1180 - 230 * q, "♪", 90, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); } bus([-20, 1800, 230], 8); bus([1100, 1820, 240], 9);
  });
}
