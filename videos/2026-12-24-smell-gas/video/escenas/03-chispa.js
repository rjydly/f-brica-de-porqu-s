// «Because inside a switch, there can be a tiny spark.» Se abre la tapa: dos lengüetas de cobre se acercan, se tocan y nace una chispa diminuta con cresta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { chispa, estallido, interruptor } from "../comun.js";
const f = voz.frase(3);
export const empieza = "because@3", ABRE = f.en("inside"), NACE = f.en("spark");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, ABRE - 0.15, ABRE + 0.3)), b = p.rango(t, NACE - 0.35, NACE), k = p.rebota(p.rango(t, NACE, NACE + 0.2)), ve = t > NACE;
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 0.96], [ABRE + 0.3, 1.12], [NACE, 1.24], [NACE + 0.15, 1.12], [f.hasta + 0.3, 1.2]])(t) }, () => {
    c.fillStyle = "#4b4a86"; c.fillRect(-500, -500, 2100, 2900); c.fillStyle = "#444380"; for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2) c.fillRect(-500 + i * 190, -400 + j * 190, 190, 190);
    e.objeto(c, (c) => { e.caja(c, 200, 640, 680, 860, 60, "#565c86"); e.caja(c, 240, 680, 600, 780, 40, "#23233f"); for (const [x, y] of [[290, 730], [790, 730], [290, 1410], [790, 1410]]) e.bola(c, x, y, 26, "#c3cbdc", { grosor: 6 }); for (const [q, col] of [[-1, "#ff5c5c"], [1, "#3aa0ff"]]) { for (const [k2, w] of [["#1f1b3d", 46], [col, 28]]) { c.strokeStyle = k2; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + q * 200, 1450); c.bezierCurveTo(540 + q * 260, 1300, 540 + q * 150, 1240, 540 + q * 200, 1120); c.stroke(); } } });
    const d = (70 + 34 * Math.sin(t * 7)) * (1 - b) + 26; for (const q of [-1, 1]) e.objeto(c, (c) => { c.save(); c.translate(540 + q * 220, 1100); c.rotate(q * 0.22 * (1 - b)); e.caja(c, q > 0 ? -220 + d : 0, -28, 220 - d, 56, 14, "#e8924a"); e.bola(c, q > 0 ? -220 + d + 20 : 200 - d, 0, 36, "#ffc58a"); c.restore(); });
    estallido(c, 540, 1060, 330, p.rango(t, NACE, NACE + 0.24), "#fff6b8"); if (ve) chispa(c, 540, 950 - 30 * Math.abs(Math.sin(t * 9)), 0.62 * k, t, { boca: "risa" });
    if (a < 1) { c.save(); c.translate(540, 1070 + 1500 * a * a); c.rotate(a * 0.9); interruptor(c, 0, 0, 2.3, 1, { cara: "o", t, mira: 0 }); c.restore(); }
  });
}
