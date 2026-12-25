// «That’s it. A question about what she just said.» De la boca de Nora sale la palabra DOG atada a un hilo; Samir tira y salen: name?, age?, bites?
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, bar, gente, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "that's@9", PREGUNTA = f.en("question"), JUSTO = f.en("just");
export function pinta(c, t) {
  const w = Math.sin(t * 6), v = p.rango(t, f.desde - 0.1, f.hasta + 0.4), y0 = 1180;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [PREGUNTA, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    bar(c, t, { a: "#3fae9a", b: "#38a490", s: "#287a6a", luces: 0 }); sombra(c, 210, 1986, 150); sombra(c, 880, 1986, 150); const a = gente(c, NORA, { x: 210, suelo: 1980, alto: 780, pose: "saluda", cara: "feliz", mira: 0.8, giro: 0.03 * w, t }), b = gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 880, suelo: 1980, alto: 800, pose: "empuja", cara: "listo", mira: -0.8, giro: -0.05 + 0.05 * w, t }); const [x1, y1] = a.boca, [x2, y2] = b.manoI; c.strokeStyle = "#1f1b3d"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.bezierCurveTo(x1 + 240, y1 - 20, x2 - 170, y0 - 260, x2, y2); c.stroke(); c.strokeStyle = "#ff3b6c"; c.lineWidth = 9; c.stroke(); ["dog", "his name?", "how old?", "good boy?"].forEach((d, i) => { const u = p.rango(v * 4.4, i * 0.9, i * 0.9 + 0.6); if (u > 0) letrero(c, 545 + (i % 2 ? 22 : -22), [1520, 1360, 1200, 1040][i] - 300 + 500 * (1 - p.llega(u)) * 0.4 + 8 * Math.sin(t * 5 + i) + 130, d, 84, { fondo: ["#fff", "#ffd23f", "#6fe0ff", "#ff9fc4"][i], k: p.rebota(u), ang: i % 2 ? 0.04 : -0.04 }); });
  });
}
