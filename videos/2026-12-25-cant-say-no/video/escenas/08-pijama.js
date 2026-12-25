// «And you already know this. Last week your friend said, I can’t come. Did you cry? You put on your pajamas.» Nora, vestida, lee «I can’t come»; giro y aparece en pijama bailando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PIJ, baila, confeti, gente, globo, letrero, movil, rayos, sala, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", VENIR = f.en("come"), LLORAS = f.en("cry"), PIJAMA = f.en("pajamas");
export function pinta(c, t) {
  const g = t > f.en("put") - 0.1, w = Math.sin(t * 11), u = p.rango(t, f.en("put") - 0.1, f.en("put") + 0.3), m = t > f.en("friend") - 0.2;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [VENIR, 1], [LLORAS, 1.06], [f.en("put"), 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (g) rayos(c, t, "#ffc6e0", "#ffb8d8", 1500); else sala(c, t); const X = g ? 540 + 60 * w : 330; if (g) { c.fillStyle = "#e88abc"; c.fillRect(-900, 1960, 2900, 900); } sombra(c, X, 2006, 170); c.save(); if (u > 0 && u < 1) { c.translate(X, 0); c.scale(Math.cos(u * 6.283) || 0.01, 1); c.translate(-X, 0); } gente(c, g ? PIJ : NORA, { x: X, suelo: 2000 - (g ? 60 * Math.abs(w) : 0), alto: 960, pose: g ? "arriba" : "quieto", cara: g ? "feliz" : t > VENIR + 0.1 ? (t > LLORAS - 0.3 ? "listo" : "contento") : "normal", mira: g ? 0 : 0.8, giro: g ? 0.12 * w : 0.02 * w, t }); c.restore(); if (!g && m) movil(c, 790, 1500 + 6 * w, 0.95 * p.rebota(p.rango(t, f.en("friend") - 0.2, f.en("friend"))), t, { ang: 0.06, dentro: (c) => { if (t > f.en("i") - 0.15) globo(c, -146, -140, 292, 100, "I can't come", 44, "#fff"); c.fillStyle = "#ffd23f"; p.circulo(c, 0, 70, 70); c.fill(); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { p.circulo(c, q * 24, 56, 9); c.fill(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 8; c.beginPath(); c.arc(0, 104, 24, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } }); if (g) confeti(c, 540, 1400, t, f.en("put"), { n: 36, fuerza: 620 }); if (t > LLORAS - 0.35) letrero(c, 540, 870, g ? "freedom!" : "did you cry?", 120, { fondo: g ? "#8fe05c" : "#8fd0ff", k: p.rebota(p.rango(t, g ? f.en("put") : LLORAS - 0.35, (g ? f.en("put") : LLORAS - 0.35) + 0.2)), ang: 0.03 }); void baila; void PIJAMA;
  });
}
