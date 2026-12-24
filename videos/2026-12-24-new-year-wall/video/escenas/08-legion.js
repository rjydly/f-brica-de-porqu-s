// «And the general did arrive early. With almost thirty thousand men.» El general mira su reloj de sol, tan contento; la cámara se abre y detrás hay filas y filas de cascos. El vecino sigue con sus piedras.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, LEGION, colinas, muralla, romano, sombra, texto, vecino, piedra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", PRONTO = f.en("early"), TREINTA = f.en("thirty");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, TREINTA - 0.55, TREINTA + 0.05)), w = Math.sin(t * 9), k = p.rebota(p.rango(t, TREINTA - 0.04, TREINTA + 0.18)), tp = 8 * Math.abs(Math.sin(t * 9)) * v;
  p.pantalla(c, { x: 540, y: p.mezcla(1180, 1060, v) + tp, zoom: p.recorrido([[f.desde, 1.24], [PRONTO, 1.34], [TREINTA, 0.96], [f.hasta + 0.5, 1.06]])(t) }, () => {
    colinas(c, t, { pueblo: 0 }); const F = [[1330, 0.34, 11], [1400, 0.42, 9], [1500, 0.54, 7], [1620, 0.7, 6]]; e.objeto(c, (c) => { for (const [i, [Y, s, n]] of F.entries()) for (let j = 0; j < n; j++) { const X = 540 + (j - (n - 1) / 2) * 260 * s * 1.25 + (i % 2) * 40, y = Y - 30 * s * Math.abs(Math.sin(t * 9 + i)); e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 26 * s, y - 210 * s); g.quadraticCurveTo(X, y - 330 * s, X + 26 * s, y - 210 * s); g.closePath(); }, "#c9303f", { grosor: 6 }); e.bola(c, X, y - 130 * s, 96 * s, "#ffd2b0", { grosor: 7 }); c.save(); c.beginPath(); c.rect(X - 120 * s, y - 260 * s, 240 * s, 130 * s); c.clip(); e.bola(c, X, y - 130 * s, 104 * s, "#ffc93c", { grosor: 7 }); c.restore(); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { p.circulo(c, X + q * 34 * s, y - 106 * s, 13 * s); c.fill(); } e.caja(c, X - 96 * s, y - 50 * s, 192 * s, 260 * s, 30 * s, "#c9303f", { grosor: 7 }); e.bola(c, X, y + 60 * s, 34 * s, "#ffc93c", { grosor: 6 }); c.fillStyle = "#a86c36"; c.fillRect(X + 108 * s, y - 330 * s, 12 * s, 520 * s); } });
    muralla(c, 760, 1950, 4, { cols: 2, s: 0.8 }); vecino(c, { x: 880, suelo: 1960, alto: 480, pose: "quieto", cara: "contento", mira: -0.4, giro: 0.05 * w, t, manoI: [830, 1790 + 22 * w], manoD: [910, 1790 + 22 * w] }); e.objeto(c, (c) => piedra(c, 870, 1764 + 22 * w, 0.6));
    const x = p.mezcla(540, 330, v); sombra(c, x, 1916, 180); const r = romano(c, GENERAL, { x, suelo: 1910, alto: 860, pose: "quieto", cara: "contento", mira: 0.3, giro: 0.05 * w, t, manoI: [x - 150, 1500] }, { capa: -1 }); { const [X, Y] = r.manoI; e.objeto(c, (c) => { c.save(); c.translate(X, Y - 30); c.rotate(0.05 * w); e.pieza(c, (g) => p.ovalo(g, 0, 0, 74, 50), "#dfe4f2"); e.pieza(c, (g) => p.poligono(g, [[-8, 0], [40, 0], [-8, -60]]), "#ffc93c", { grosor: 6 }); c.restore(); }); } if (t > TREINTA - 0.04) texto(c, 540, 720, "30,000", 210, { color: "#ffd23c", contorno: "#1f1b3d", k, ang: -0.04 });
  });
}
