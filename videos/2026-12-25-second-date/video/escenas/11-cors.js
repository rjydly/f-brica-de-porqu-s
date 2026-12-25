// «The people who asked more of those got more second dates. And most of us would never guess it.» Dos calendarios: uno se llena de corazones, el otro tiene una polilla; el público, sorprendido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TEO, gente, ojos, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "the@11", MAS = f.en("more", 2), NUNCA = f.en("never");
const cor = (c, x, y, r) => { c.save(); c.translate(x, y); c.scale(r / 50, r / 50); c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-80, -20, -40, -70, 0, -28); c.bezierCurveTo(40, -70, 80, -20, 0, 40); c.fill(); c.restore(); };
export function pinta(c, t) {
  const w = Math.sin(t * 6), k = p.rango(t, f.en("asked") - 0.2, MAS + 0.4) * 9, g = t > f.en("most") - 0.1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.02], [MAS, 1.06], [NUNCA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#7a5cf0", "#8568f5", 1200); [[290, "#ff5c8a", 1], [790, "#8a93ad", 0]].forEach(([x, col, si]) => { c.save(); c.translate(x, 1040); c.rotate(0.02 * Math.sin(t * 4 + x)); e.objeto(c, (c) => { e.caja(c, -210, -250, 420, 500, 24, "#fff"); e.caja(c, -210, -250, 420, 110, 24, col); }); texto(c, 0, -194, si ? "HE ASKS" : "HE TALKS", 66, { color: "#fff" }); for (let i = 0; i < 9; i++) { const X = -130 + (i % 3) * 130, Y = -70 + Math.floor(i / 3) * 120; c.fillStyle = "#eef1f8"; c.fillRect(X - 52, Y - 48, 104, 96); if (si && k > i) { c.fillStyle = "#ff3b6c"; cor(c, X, Y, 46 * p.rebota(p.rango(k, i, i + 0.9)) * (1 + 0.06 * Math.sin(t * 9 + i))); } } if (!si) { const X = 90 * Math.cos(t * 1.7), Y = 50 + 90 * Math.sin(t * 2.6); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (h) => p.ovalo(h, X + q * 34, Y - 12, 34 * Math.abs(Math.cos(t * 16)) + 8, 26, q * 0.4), "#c9a26c"); e.caja(c, X - 11, Y - 34, 22, 60, 10, "#8a5a34"); }); } c.restore(); }); sombra(c, 290, 1986, 150); sombra(c, 790, 1986, 150); gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 290, suelo: 1980, alto: 620, pose: "jarras", cara: g ? "listo" : "contento", mira: 0.5, giro: 0.03 * w, t }); gente(c, TEO, { x: 790, suelo: 1980, alto: 620, pose: g ? "cabeza" : "piensa", cara: g ? "susto" : "duda", mira: -0.8, giro: 0.03 * w, t });
  });
}
