// «Then you hear steps. On the stairs. Slow.» La luz por debajo de la puerta y la sombra de dos pies que se acercan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, porta, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "then@11", PASSOS = f.en("steps"), ESCALA = f.en("stairs"), LENT = f.en("slow");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1d1c45"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#16153a"; c.fillRect(-900, 1760, 2900, 1400); const l = p.rango(t, f.desde, ESCALA); porta(c, 540, 1760, { clau: 1, llum: 0.4 + 0.6 * l }); const u = p.rango(t, PASSOS, FIN + 0.2), a = 14 * Math.abs(Math.sin(t * 3)); for (const q of [-1, 1]) { c.fillStyle = "#12112f"; const x = p.mezcla(250, 540, u) + q * 74; c.fillRect(x - 44, 1744 - (q > 0 ? a : 0) * 0.3, 88, 24); c.fillStyle = "rgba(14,13,38,0.55)"; p.poligono(c, [[x - 44, 1760], [x + 44, 1760], [x + 44 + (x - 540) * 0.7 + 30, 2070], [x - 44 + (x - 540) * 0.7 - 30, 2070]]); c.fill(); } const T = [PASSOS, ESCALA, LENT], i = t > LENT - 0.1 ? 2 : t > ESCALA - 0.1 ? 1 : 0; for (let j = 0; j <= i; j++) texto(c, [118, 962, 118][j], [1560, 1330, 1080][j], "step", 66 * entra(t, T[j] - 0.1), { color: "#fff", contorno: "#12112f", ang: j % 2 ? 0.08 : -0.08 });
  });
}
