// «The second house asks two experts. Twins. Eleven years old.» Sala de juntas: trajes muy serios; las dos sillas del final giran... y son dos niñas sorbiendo zumo, con los pies colgando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AZUL, GEMA, GEMB, estallido, gemela, sombra, texto, traje } from "../comun.js";
const f = voz.frase(7);
export const empieza = "the@7", EXPERTAS = f.en("experts"), GEMELAS = f.en("twins"), ONCE = f.en("eleven");
export const zumo = (c, x, y, t, col) => { e.caja(c, x - 38, y - 60, 76, 110, 10, col); c.strokeStyle = "#1f1b3d"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(x + 8, y - 60); c.lineTo(x, y - 128); c.stroke(); c.strokeStyle = "#ffffff"; c.lineWidth = 8; c.stroke(); };
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, GEMELAS - 0.45, GEMELAS)), ve = g > 0.5, w = Math.sin(t * 9), an = Math.abs(Math.cos(g * Math.PI)), k = p.rebota(p.rango(t, ONCE - 0.05, ONCE + 0.15));
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 1000], [EXPERTAS, 1080], [f.hasta + 0.5, 1080]])(t), zoom: p.recorrido([[f.desde, 0.98], [EXPERTAS + 0.2, 1.12], [GEMELAS - 0.1, 1.06], [f.hasta + 0.5, 1.18]])(t) }, () => {
    c.fillStyle = "#3d8fd6"; c.fillRect(-900, -900, 2900, 2600); c.fillStyle = "#4f9ee2"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2600); c.fillStyle = "#1f4f8a"; c.fillRect(-900, 1600, 2900, 1500); e.objeto(c, (c) => e.caja(c, 200, 620, 680, 150, 24, "#1f4f8a")); texto(c, 540, 696, "HOUSE 2", 120, { color: "#ffffff", contorno: "#1f1b3d", ang: 0.01 * w });
    [[60, p.GENTE.samir], [300, AZUL], [780, p.GENTE.abuelo], [1020, p.GENTE.lola]].forEach(([x, q], i) => traje(c, { ...q, ropa: "#2b3a66", franja: null, pantalon: "#2b3a66" }, { x, suelo: 1640 + 6 * Math.sin(t * 5 + i), alto: 700, pose: "quieto", cara: ve ? "susto" : "listo", mira: x < 540 ? 1 : -1, miraY: 0.5, t: t + i, corbata: ["#ff5c5c", "#ffd23c", "#7dffb0", "#ff9d3c"][i] })); 
    for (const [q, quien, col] of [[-1, GEMA, "#ff9d3c"], [1, GEMB, "#a6d934"]]) { const x = 540 + q * 190; sombra(c, x, 1846, 190); e.objeto(c, (c) => { e.caja(c, x - 20, 1680, 40, 130, 8, "#565c86"); e.caja(c, x - 110, 1790, 220, 44, 20, "#565c86"); }); c.save(); c.translate(x, 0); c.scale(Math.max(0.08, an), 1); c.translate(-x, 0); e.objeto(c, (c) => { e.caja(c, x - 170, 1050, 340, 560, 80, "#2b2a45"); if (!ve) e.caja(c, x - 130, 1100, 260, 420, 50, "#3b3f63"); e.caja(c, x - 180, 1580, 360, 110, 40, "#2b2a45"); }); if (ve) { gemela(c, quien, { x, suelo: 1720, alto: 640, pose: "sentado", cara: "listo", mira: -q * 0.8, giro: 0.05 * Math.sin(t * 5 + q), t: t + q, manoI: [x - 40, 1530], manoD: [x + 40, 1530] }); e.objeto(c, (c) => zumo(c, x, 1510, t, col)); } c.restore(); }
    estallido(c, 540, 1300, 620, p.rango(t, GEMELAS - 0.12, GEMELAS + 0.1), "#ffffff"); if (t > ONCE - 0.05) texto(c, 540, 930, "11", 250, { color: "#ffd23c", contorno: "#1f1b3d", k, ang: 0.08 * w });
  });
}
