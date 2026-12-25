// «They weren’t counting jokes. They were counting questions.» El científico tira los «ha» a la papelera y mete signos de interrogación, vivos, en un tarro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, duda, gente, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "they@6", BROMAS = f.en("jokes"), CUENTA = f.en("counting", 2), PREGUNTAS = f.en("questions");
const DOC = { ...ABUELO, ropa: "#ffffff", franja: "#dfe7f5" };
export function pinta(c, t) {
  const n = t > f.en("they", 2) - 0.1, w = Math.sin(t * 6), k = p.rango(t, f.en("they", 2), PREGUNTAS + 0.3) * 6;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [BROMAS, 1.08], [f.en("they", 2), 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, n ? "#a06bff" : "#8a94b8", n ? "#ab7bff" : "#95a0c2", 1300); sombra(c, 280, 1986, 170); gente(c, DOC, { x: 280, suelo: 1980, alto: 860, pose: "senala", cara: n ? "contento" : "normal", mira: 0.8, giro: 0.04 * w, t }); if (!n) { e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[610, 1560], [950, 1560], [900, 1990], [660, 1990]]), "#6b7390"); e.caja(c, 590, 1530, 380, 50, 14, "#8a93ad"); }); for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1, X = p.mezcla(520, 780, q), Y = 1420 - 420 * Math.sin(Math.PI * Math.min(1, q * 0.9 + 0.1)) + 110 * q; if (Y < 1530) { c.save(); c.translate(X, Y); c.rotate(q * 3 - 1); texto(c, 0, 0, "HA", 120, { color: "#ffd23f", contorno: "#1f1b3d", k: 1 - 0.4 * q }); c.restore(); } } return; }
    c.save(); c.fillStyle = "rgba(255,255,255,0.28)"; c.beginPath(); c.roundRect(560, 1180, 430, 800, 70); c.fill(); [[680, 1940], [860, 1950], [770, 1750], [660, 1590], [880, 1610], [770, 1420]].forEach(([x, y], i) => { const u = p.rango(k, i, i + 1); if (u > 0) duda(c, x, p.mezcla(900, y, 1 - (1 - u) ** 2), 0.68, t + i, { col: ["#ffd23f", "#ff7ab0", "#6fe0ff"][i % 3], salta: u >= 1 ? 0.6 : 0 }); }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); c.roundRect(560, 1180, 430, 800, 70); c.stroke(); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.moveTo(605, 1330); c.lineTo(605, 1700); c.stroke(); c.restore(); e.objeto(c, (c) => e.caja(c, 580, 1130, 390, 66, 20, "#ff9a3d"));
  });
}
