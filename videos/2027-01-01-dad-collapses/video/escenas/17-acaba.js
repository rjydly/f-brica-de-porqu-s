// «A few Sundays later. Pancakes. And he finally finishes the joke.» Otro domingo: el padre en la mesa, con manta, acaba el chiste.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, GERMA, PARE, cuina, pila, sombra, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "a@17", DIUM = f.en("Sundays"), PANC = f.en("Pancakes"), ACABA = f.en("finishes"), ACUDIT = f.en("joke");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    cuina(c, t); const n = t > ACABA - 0.3; sombra(c, 540, 2000, 200); gente(c, PARE, { x: 540, suelo: 2190, alto: 980, pose: n ? "saluda" : "quieto", cara: "feliz", habla: n, t }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(380, 1700); g.quadraticCurveTo(430, 1620, 470, 1640); g.lineTo(540, 1740); g.lineTo(610, 1640); g.quadraticCurveTo(650, 1620, 700, 1700); g.lineTo(740, 2000); g.lineTo(340, 2000); g.closePath(); }, "#a895ff")); [[FILLA, 170, 860, 0.8], [GERMA, 910, 860, -0.8]].forEach(([Q, x, H, m], i) => gente(c, Q, { x, suelo: 2270, alto: H, pose: "quieto", cara: n ? "contento" : "feliz", mira: m, miraY: -0.1, t: t + i })); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 540, 2070, 640, 110), "#fff6e4"); }); pila(c, 540, 2060, 1.05, 5); for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.strokeStyle = "rgba(255,255,255," + 0.8 * Math.sin(q * 3.14) + ")"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(440 + i * 100 + 12 * Math.sin(k + t * 4), 1850 - 90 * q - k * 16); c.stroke(); } letrero(c, 540, 850, n ? "he FINISHES it" : t > PANC - 0.15 ? "PANCAKES" : "weeks later", n ? 124 : 156, { fondo: n ? "#8fe05c" : t > PANC - 0.15 ? "#ffd23f" : "#fff", k: entra(t, n ? ACABA - 0.25 : t > PANC - 0.15 ? PANC - 0.1 : f.desde + 0.1), ang: -0.03 });
  });
}
