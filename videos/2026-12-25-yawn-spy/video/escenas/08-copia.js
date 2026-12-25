// «You don’t decide it. Your face just copies the other face.» La cabeza de Teo sale de una fotocopiadora con la misma boca abierta; él intenta cerrársela con las manos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, bosteza, estallido, gente, ojos, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "you@8", DECIDE = f.en("decide"), COPIA = f.en("copies"), OTRA = f.en("other");
export function pinta(c, t) {
  const n = t > COPIA - 0.35, w = Math.sin(t * 7), u = p.suaviza(p.rango(t, f.desde + 0.1, DECIDE + 0.2)), s = p.rango(t, COPIA - 0.3, OTRA), k = p.suaviza(p.rango(t, OTRA - 0.05, OTRA + 0.4));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [COPIA - 0.35, 1.22], [COPIA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#6a7fe0"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#768ae6"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 3700); if (!n) { const r = gente(c, TEO, { x: 540 + 8 * Math.sin(t * 40) * u, suelo: 2110, alto: 1080, pose: u > 0.3 ? "cabeza" : "quieto", cara: u > 0.3 ? "susto" : "duda", mira: w, giro: 0.05 * w, t }); bosteza(c, r, u * (0.8 + 0.2 * w)); if (u > 0.7) texto(c, 540, 850, "NOOO", 170, { color: "#fff", contorno: "#1f1b3d", k: 1 + 0.05 * w, ang: 0.05 * w }); return; } const cara = (x, y, R, q, U) => { const r = gente(c, q, { x, suelo: y + R * 5, alto: R * 6.4, pose: "quieto", cara: "dormido", giro: 0.03 * w, t }); bosteza(c, r, U); }; c.save(); c.beginPath(); c.rect(-300, 560, 1700, 600); c.clip(); cara(540, 1010, 150, NORA, 1); c.restore(); e.objeto(c, (c) => { e.caja(c, 130, 1140, 820, 420, 50, "#e9ecff"); e.caja(c, 130, 1140, 820, 90, 30, "#aab2d8"); e.caja(c, 230, 1450, 620, 60, 20, "#2b2a45"); ojos(c, 540, 1330, 1.3, t, { boca: "feliz", miraY: s < 1 ? -0.8 : 0.8 }); }); c.save(); c.globalAlpha = 0.85; c.fillStyle = "#7dffb0"; c.fillRect(p.mezcla(170, 880, s < 1 ? s : 0), 1146, 40, 78); c.restore(); if (k > 0) { c.save(); c.beginPath(); c.rect(-300, 1490, 1700, 1200); c.clip(); const Y = p.mezcla(1100, 1720, k); e.objeto(c, (c) => e.caja(c, 290, Y - 220, 500, 520, 16, "#fff")); c.beginPath(); c.rect(300, Math.max(1490, Y - 210), 480, 500); c.clip(); cara(540, Y + 40, 130, TEO, 1); c.restore(); } estallido(c, 540, 1500, 380, p.rango(t, OTRA + 0.3, OTRA + 0.5), "#fff");
  });
}
