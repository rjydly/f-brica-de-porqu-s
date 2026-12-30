// «Somebody is touching you on all four sides. That's the sign. That's when you leave.» Desde arriba: Iris, y una persona pegada por cada lado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, capet, texto, letrero, IRIS } from "../comun.js";
const f = voz.frase(3);
export const empieza = "somebody@3", TOCA = f.en("touching"), QUATRE = f.en("four"), SENYAL = f.en("sign"), MARXA = f.en("leave");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [QUATRE, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#4a3a94"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#54439f"; for (let i = 0; i < 9; i++) c.fillRect(-60 + i * 150, -900, 75, 3800); const u = p.suaviza(p.rango(t, f.desde, QUATRE)), D = p.mezcla(560, 0, u), X = 540, Y = 1570; const P = [[0, -1, 0], [1, 0, 1], [0, 1, 2], [-1, 0, 3]]; for (const [a, b, i] of P) capet(c, X + a * (D + 330) + 5 * Math.sin(t * 4 + i), Y + b * (D + 235) + 5 * Math.cos(t * 4 + i), 2.2, ["#ff8f3f", "#4c8dff", "#2fae6b", "#7a5cff"][i], ["#3a2418", "#e0a03a", "#1f1b3d", "#cfc9dc"][i]); capet(c, X, Y, 2.3, IRIS.ropa || "#ff5c9a", "#5a3056", { monyo: 1, a: 0.05 * w }); if (t > QUATRE - 0.1) P.forEach(([a, b], i) => { const k = entra(t, QUATRE - 0.1 + i * 0.09); if (k <= 0) return; e.objeto(c, (c) => e.bola(c, X + a * 178, Y + b * 118, 52 * k, "#ff3b4e")); texto(c, X + a * 178, Y + b * 118 + 3, String(i + 1), 66 * k, { color: "#fff" }); }); const i = t > MARXA - 0.5 ? 2 : t > QUATRE - 0.15 ? 1 : 0; letrero(c, 540, 850, ["somebody's touching", "all 4 SIDES", "LEAVE now"][i], [94, 140, 150][i], { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, [TOCA - 0.2, QUATRE - 0.1, MARXA - 0.4][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
