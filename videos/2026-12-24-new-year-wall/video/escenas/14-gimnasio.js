// «So on January first, when you make a big plan, remember the general.» Nora, con chándal nuevo y cinta, delante de un gimnasio de neón; a su lado aparece el general vendado, le pone la mano en el hombro y asiente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, NORA, confeti, romano, sombra, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "so@14", PLAN = f.en("plan"), GEN = f.en("general");
export const calle = (c, t) => { c.fillStyle = "#3b3f8f"; c.fillRect(-900, -900, 2900, 2600); e.objeto(c, (c) => { e.caja(c, 60, 560, 960, 1060, 16, "#ff9d3c"); c.fillStyle = "#cfeeff"; c.fillRect(110, 960, 380, 620); c.fillRect(590, 960, 380, 620); e.caja(c, 230, 610, 620, 210, 40, "#1f1b3d"); }); c.save(); c.globalAlpha = 0.86 + 0.14 * Math.sin(t * 5); c.restore(); for (let i = 0; i < 2; i++) { const X = 300 + i * 480, y = 1240 - 60 * Math.abs(Math.sin(t * 6 + i)); c.strokeStyle = "#1f1b3d"; c.lineWidth = 16; c.beginPath(); c.moveTo(X - 130, y); c.lineTo(X + 130, y); c.stroke(); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { c.beginPath(); c.roundRect(X + q * 120 - 22, y - 60, 44, 120, 12); c.fill(); } } c.fillStyle = "#565c86"; c.fillRect(-900, 1620, 2900, 1500); c.fillStyle = "#666d99"; for (let i = 0; i < 12; i++) c.fillRect(-900 + i * 260, 1620, 14, 1500); };
export function pinta(c, t) {
  const w = Math.sin(t * 9), g = p.llega(p.rango(t, GEN - 0.5, GEN)), x = p.mezcla(540, 330, g);
  p.pantalla(c, { x: 540, y: 1060, zoom: p.recorrido([[f.desde, 1.12], [PLAN, 1.04], [GEN, 1.02], [f.hasta + 0.5, 1.14]])(t) }, () => {
    calle(c, t); texto(c, 540, 716, "GYM", 180, { color: "#7dffb0", contorno: "#1f7a4a", k: 1 + 0.02 * w }); sombra(c, x, 1876, 170); e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1870 - 60 * Math.abs(Math.sin(t * 7)) * (1 - g), alto: 880, quien: NORA, pose: t < GEN - 0.4 ? "jarras" : "quieto", cara: g > 0.6 ? "duda" : "contento", mira: g > 0.6 ? 1 : 0, giro: 0.04 * w, t }), [X, Y] = r.cabeza, R = r.radio; e.caja(c, X - R * 1.04, Y - R * 0.72, R * 2.08, R * 0.28, 12, "#7dffb0", { grosor: 6 }); });
    if (g > 0) { const X = p.mezcla(1400, 740, g); sombra(c, X, 1886, 180); romano(c, GENERAL, { x: X, suelo: 1880, alto: 900, pose: g < 1 ? "camina" : "quieto", cara: "triste", mira: -1, giro: 0.08 * Math.sin(t * 6), t, ...(g === 1 ? { manoI: [X - 215, 1440] } : {}) }, { capa: 1, vendado: 1 }); } confeti(c, 540, 1300, t, f.en("big"));
  });
}
