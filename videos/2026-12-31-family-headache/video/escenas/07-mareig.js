// «First, it makes you dizzy. Then it does something worse. It makes you bad at deciding.» La habitación da vueltas; dos puertas, y Teo elige la mala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, salo, gas, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "first@7", MAREIG = f.en("dizzy"), PITJOR = f.en("worse"), DECIDIR = f.en("deciding");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PITJOR, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("it", 3) - 0.1; if (!n) { c.save(); c.translate(540, 1500); c.rotate(0.13 * Math.sin(t * 1.8)); c.scale(1.2, 1.2); c.translate(-540, -1500); salo(c, t); c.restore(); gente(c, JO, { x: 540 + 30 * Math.sin(t * 1.8), suelo: 2100, alto: 960, pose: "cabeza", cara: "dolor", giro: 0.13 * Math.sin(t * 2.2), t }); for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.571; c.save(); c.translate(540 + 30 * Math.sin(t * 1.8) + 210 * Math.cos(a), 1130 + 50 * Math.sin(a)); e.pieza(c, (g) => { g.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? 18 : 40, b = k * 0.628 - 1.571; k ? g.lineTo(R * Math.cos(b), R * Math.sin(b)) : g.moveTo(R * Math.cos(b), R * Math.sin(b)); } g.closePath(); }, "#ffd23f"); c.restore(); } gas(c, t, 0.14); const m = t > PITJOR - 0.3; letrero(c, 540, 850, m ? "then... WORSE" : "DIZZY", m ? 126 : 190, { fondo: m ? "#ff3b4e" : "#ffd23f", color: m ? "#fff" : undefined, k: entra(t, m ? PITJOR - 0.2 : MAREIG - 0.15), ang: -0.03 }); return; } fondo(c, "#4a43a0", "#453e98", 2040, "#38327f"); for (const [x, col, s, d] of [[250, "#8fe05c", "OUT", 0], [830, "#a895ff", "BED", 1]]) { e.objeto(c, (c) => { e.caja(c, x - 160, 1180, 320, 860, 16, "#fff6e4"); e.caja(c, x - 130, 1210, 260, 830, 10, col); e.bola(c, x + 90, 1660, 20, "#ffd23f"); }); texto(c, x, 1330, s, 104, { color: "#fff", contorno: "#1f1b3d" }); } const u = p.suaviza(p.rango(t, f.en("it", 3), DECIDIR + 0.2)), X = p.mezcla(430, 545, u); sombra(c, X, 2126, 160); gente(c, JO, { x: X, suelo: 2120, alto: 860, pose: "quieto", cara: "dormido", mira: 0.7, giro: 0.08 * Math.sin(t * 3), t, manoD: [X + 170, 1640] }); letrero(c, 540, 850, "BAD at deciding", 114, { fondo: "#ffd23f", k: entra(t, f.en("bad") - 0.1), ang: 0.03 });
  });
}
