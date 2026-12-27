// «It finds you right away. Under a blanket. Eating cereal.» Vista térmica: tú, naranja y amarillo, bajo la manta, comiendo cereales.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, sofa, visor, letrero, NORA } from "../comun.js";
const f = voz.frase(6);
export const empieza = "it@6", MANTA = f.en("blanket"), CEREALS = f.en("cereal");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.14], [MANTA - 0.4, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#2a1a66"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(90,60,190,0.28)"; p.ovalo(c, 100 + (i * 260) % 1000 + 30 * Math.sin(t + i), 800 + i * 160, 260, 120); c.fill(); } sofa(c, 540, 2030, 1.05, "#4a3aa8"); const k = Math.max(0, Math.sin(t * 6)); for (const [q, a] of [[2.6, 0.18], [2, 0.25]]) { c.fillStyle = "rgba(255,90,60," + a + ")"; p.ovalo(c, 540, 1560, 170 * q, 210 * q); c.fill(); } const g = gente(c, { ...NORA, tinte: undefined, colorPelo: "#ff5c2e", ropa: "#ffb52e", franja: "#ffe04a", pantalon: "#ff8a1f" }, { x: 540, suelo: 2090, alto: 1000, pose: "quieto", cara: t > CEREALS ? "susto" : "contento", mira: 0, miraY: t > CEREALS ? -0.6 : 0.6, tinte: ["#ffd23f", 0.75], t, manoI: [440, 1720], manoD: [620 - 60 * k, 1700 - 120 * k] }); void g; e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(170, 1830 + 10 * w); g.quadraticCurveTo(540, 1720, 910, 1830 - 10 * w); g.lineTo(980, 2080); g.quadraticCurveTo(540, 2150, 100, 2080); g.closePath(); }, "#c2387a"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(400, 1740); g.lineTo(640, 1740); g.quadraticCurveTo(630, 1870, 520, 1870); g.quadraticCurveTo(410, 1870, 400, 1740); g.closePath(); }, "#5cb8f5"); }); for (let i = 0; i < 6; i++) { c.fillStyle = ["#ffe04a", "#ff9cc0", "#8fe05c"][i % 3]; p.circulo(c, 430 + i * 36, 1736 - 6 * Math.abs(Math.sin(t * 6 + i)), 17); c.fill(); } visor(c, t); letrero(c, 540, 850, t > CEREALS - 0.15 ? "crunch crunch" : "FOUND YOU", 128, { fondo: t > CEREALS - 0.15 ? "#fff" : "#ff3b4e", color: t > CEREALS - 0.15 ? undefined : "#fff", k: entra(t, t > CEREALS - 0.15 ? CEREALS - 0.15 : f.desde + 0.15), ang: -0.03 });
  });
}
