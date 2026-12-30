// «You want to push back. But you can't push a wave. You only get tired.» Iris empuja una ola enorme de gente y agua; la ola, ni caso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, TEO, IRIS, BRUNO, ABUELO } from "../comun.js";
const f = voz.frase(7);
export const empieza = "you@7", EMPENY = f.en("push"), ONA = f.en("wave"), CANSA = f.en("tired");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fc3ff", "#84baf8", 2060, "#4a7fc4"); const g = 24 * Math.sin(t * 2.2), can = t > CANSA - 0.4; e.objeto(c, (c) => e.pieza(c, (h) => { h.beginPath(); h.moveTo(1300, 2300); h.lineTo(1300, 1040); h.bezierCurveTo(1040 + g, 960, 640 + g, 1000, 500 + g, 1300); h.bezierCurveTo(640 + g, 1190, 760 + g, 1240, 740 + g, 1420); h.bezierCurveTo(720 + g, 1700, 620, 1900, 520, 2090); h.lineTo(520, 2300); h.closePath(); }, "#3f8fe0")); for (let i = 0; i < 9; i++) { c.fillStyle = "#fff"; p.circulo(c, 500 + g + i * 62 - 6, 1300 - Math.sin(i / 8 * 1.9) * 260 + 8 * Math.sin(t * 5 + i), 42 + (i % 3) * 12); c.fill(); } for (const [Q, x, y, H, a] of [[TEO, 940, 1840, 330, -0.4], [BRUNO, 820, 2060, 320, 0.3], [ABUELO, 1010, 1420, 290, 0.5]]) gente(c, Q, { x: x + g, suelo: y + 16 * Math.sin(t * 3 + x), alto: H, pose: "arriba", cara: "grito", giro: a, t }); const sl = can ? 0 : 30 * p.rango(t, EMPENY, ONA); sombra(c, 340 - sl, 2096, 200); gente(c, IRIS, { x: (can ? 280 : 350) - sl, suelo: 2090, alto: 960, pose: can ? "agachado" : "empuja", cara: can ? "ahogo" : "dolor", mira: 1, sudor: can, t }); letrero(c, 540, 850, can ? "just TIRED" : "PUSH? a wave?", can ? 146 : 122, { fondo: can ? "#ff3b4e" : "#fff", color: can ? "#fff" : undefined, k: entra(t, can ? CANSA - 0.2 : EMPENY - 0.1), ang: -0.03 });
  });
}
