// «She’d learned it in geography class. Two weeks before.» La niña en el pupitre; en la pizarra, el mar que se retira y la ola; el profesor señala; el calendario retrocede dos semanas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NENA, SAMIR, gente, letrero, fondo, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "she'd@11", CLASE = f.en("geography"), DOS = f.en("two");
export const PROFE = { ...SAMIR, gafas: true, ropa: "#c98a52", franja: "#a8703c", pantalon: "#5a3a22" };
export function pinta(c, t) {
  const w = Math.sin(t * 6), u = p.rango(t, f.desde, DOS), k = p.rebota(p.rango(t, DOS - 0.1, DOS + 0.1));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [CLASE, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    fondo(c, "#ffe3a8", "#ffdb94", 1850, "#c98a52"); e.objeto(c, (c) => e.caja(c, 60, 740, 700, 520, 16, "#8a5a34")); c.fillStyle = "#2f6b52"; c.fillRect(88, 768, 644, 464); c.save(); c.beginPath(); c.rect(88, 768, 644, 464); c.clip(); c.strokeStyle = "#fff"; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 60 * Math.min(1, u * 1.6); i++) { const x = 110 + i * 7; c[i ? "lineTo" : "moveTo"](x, 1130 - 14 * Math.sin(i * 0.6)); } c.stroke(); if (u > 0.45) { const q = p.rango(u, 0.45, 0.95); c.beginPath(); for (let i = 0; i <= 40 * q; i++) { const a = i / 40, x = 420 + 250 * a, y = 1130 - 270 * Math.sin(a * 2.3); c[i ? "lineTo" : "moveTo"](x, y); } c.stroke(); } texto(c, 270, 870, "TSUNAMI", 76, { color: "#ffe98a" }); c.restore(); const r = gente(c, PROFE, { x: 880, suelo: 1960, alto: 960, pose: "jarras", cara: "contento", mira: -1, giro: 0.04 * w, t, manoI: [650, 1420 + 26 * Math.sin(t * 4)] }); e.objeto(c, (c) => { c.save(); c.translate(...r.manoI); c.rotate(-0.5 + 0.1 * Math.sin(t * 4)); e.caja(c, -10, -190, 20, 210, 6, "#8a5a34"); c.restore(); }); gente(c, NENA, { x: 330, suelo: 2130, alto: 760, pose: "quieto", cara: "susto", mira: 0.4, miraY: -0.7, giro: 0.04 * Math.sin(t * 5), t, manoD: [470, 1810 + 8 * Math.sin(t * 16)], manoI: [240, 1830] }); e.objeto(c, (c) => { e.caja(c, 90, 1860, 520, 60, 14, "#e0a56a"); e.caja(c, 130, 1910, 40, 300, 6, "#c98a52"); e.caja(c, 530, 1910, 40, 300, 6, "#c98a52"); e.caja(c, 400, 1836, 130, 28, 6, "#fff"); }); if (k > 0) letrero(c, 690, 1740, "2 weeks before", 72, { fondo: "#ff5c6c", color: "#fff", k, ang: -0.04 });
  });
}
