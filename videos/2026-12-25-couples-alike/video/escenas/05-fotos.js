// «So in twenty twenty, two researchers checked five hundred and seventeen. Wedding photos. Then, photos decades later.» Pared de fotos que se llena; contador hasta 517; luego, una foto de boda y otra de mayores con una lupa encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, EL, ELLA, IRIS, LOLA, NORA, SAMIR, TEO, cana, fondo, foto, letrero, pareja, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", CUENTA = f.en("five"), FIN = f.en("seventeen"), BODA = f.en("wedding"), TARDE = f.en("decades");
const Q = [[TEO, LOLA], [NORA, BRUNO], [SAMIR, IRIS], [LOLA, SAMIR], [BRUNO, NORA], [IRIS, TEO], [NORA, SAMIR], [LOLA, TEO], [BRUNO, IRIS]], C = ["#bfe4ff", "#ffe0b8", "#ffd0e0", "#d6f5c4"];
export function pinta(c, t) {
  const n = t > BODA - 0.12, N = Math.round(517 * p.suaviza(p.rango(t, f.en("checked"), FIN + 0.1))), w = Math.sin(t * 4), k = p.rebota(p.rango(t, f.en("then") - 0.1, f.en("then") + 0.15));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CUENTA, 1.02], [FIN, 1], [BODA - 0.12, 1.05], [BODA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#3fa796", "#49b3a1", 2300, "#2b7a6c"); if (!n) { for (let i = 0; i < 9; i++) { const T = f.desde - 0.2 + i * 0.16, q = p.rebota(p.rango(t, T, T + 0.25)); if (q < 0.03) continue; foto(c, 200 + (i % 3) * 340, 1190 + Math.floor(i / 3) * 355, 1.05 * q, 0.05 * Math.sin(i * 2.4) + 0.02 * Math.sin(t * 3 + i), pareja(...Q[(i + Math.floor(Math.max(0, t - CUENTA) * 7 + i * 0.4)) % 9], 0.3), { col: C[i % 4] }); } if (t > f.en("checked") - 0.1) letrero(c, 540, 860, `${N} couples`, 116, { fondo: "#ffd23f", k: 1 + 0.03 * Math.sin(t * 24) * (N < 517 ? 1 : 0), ang: -0.03 }); return; } foto(c, 290, 1460, 1.75, -0.05, (c) => { gente2(c, { ...EL, ropa: "#2b2a45", franja: "#2b2a45" }, { ...ELLA, ropa: "#fff", franja: "#fff" }, t); }, { col: "#ffd0e0" }); if (k > 0.03) foto(c, 790, 1540, 1.75 * k, 0.05, (c) => { gente2(c, cana(EL), cana(ELLA), t); }, { col: "#ffe0b8" }); letrero(c, 540, 880, t > TARDE - 0.2 ? "decades later" : "wedding day", 104, { fondo: t > TARDE - 0.2 ? "#ffb52e" : "#ff9ac6", k: p.rebota(p.rango(t, t > TARDE - 0.2 ? TARDE - 0.2 : BODA - 0.1, (t > TARDE - 0.2 ? TARDE - 0.2 : BODA - 0.1) + 0.2)), ang: 0.03 }); if (t > TARDE - 0.3) { const x = 540 + 250 * Math.sin(t * 2.4), y = 1480; e.objeto(c, (c) => tira(c, [x + 90, y + 100, x + 220, y + 260], 44, "#8a5a34")); c.fillStyle = "rgba(255,255,255,0.28)"; p.circulo(c, x, y, 130); c.fill(); for (const [col, W] of [["#1f1b3d", 40], ["#c9cfe0", 20]]) { c.strokeStyle = col; c.lineWidth = W; p.circulo(c, x, y, 130); c.stroke(); } } void w;
  });
}
const gente2 = (c, A, B, t) => pareja(A, B, t, { cara: "contento" })(c);
