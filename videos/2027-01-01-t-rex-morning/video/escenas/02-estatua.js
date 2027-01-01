// «First. The movies lied. Don't stand still. It can see you.» Nora, quieta como una estatua; el T. rex la mira de cerca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NO, trex, habitacio, sombra, letrero, prohibido, TEO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "first@2", MENT = f.en("lied"), QUIET = f.en("still"), VEU = f.en("see");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [VEU, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("don't") - 0.1) { c.fillStyle = "#2a1f4e"; c.fillRect(-900, -900, 2900, 3900); e.objeto(c, (c) => e.caja(c, 90, 1120, 900, 560, 16, "#f4f0ff")); c.fillStyle = "#3a5a4a"; c.fillRect(112, 1142, 856, 516); c.save(); c.beginPath(); c.rect(112, 1142, 856, 516); c.clip(); trex(c, 380, 1700, 0.56, t, { boca: 0.5, ulls: "avall" }); gente(c, TEO, { x: 800, suelo: 1640, alto: 330, pose: "quieto", cara: "listo", t: 0 }); c.restore(); c.fillStyle = "rgba(255,255,255,0.08)"; for (let i = 0; i < 9; i++) c.fillRect(112, 1142 + ((i * 60 + t * 50) % 516), 856, 10); prohibido(c, 540, 1400, 230, p.llega(p.rango(t, MENT - 0.1, MENT + 0.15))); for (let i = 0; i < 5; i++) { c.fillStyle = "#15102e"; p.circulo(c, 120 + i * 210, 2010 + 8 * Math.sin(t * 3 + i), 92); c.fill(); c.fillRect(20 + i * 210, 2070, 200, 300); } letrero(c, 540, 850, "the movies LIED", 110, { fondo: "#ffd23f", k: entra(t, MENT - 0.25), ang: -0.03 }); return; } habitacio(c, t); const n = t > VEU - 0.2; sombra(c, 200, 2130, 340); trex(c, 200 + (n ? 30 : 0), 2120, 1.0, t, { ulls: n ? "fixos" : "normal", boca: n ? 0.1 : 0.35 }); sombra(c, 860, 2130, 150); gente(c, NO, { x: 885, suelo: 2124, alto: 780, pose: "quieto", cara: n ? "susto" : "normal", mira: n ? -0.7 : 0, giro: n ? 0.01 * Math.sin(t * 26) : 0, sudor: true, tinte: ["#b8bcc8", n ? 0 : 0.75], t: n ? t : 0 }); letrero(c, 540, 850, n ? "it SEES you" : "DON'T stand still", n ? 144 : 104, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? VEU - 0.15 : QUIET - 0.35), ang: 0.03 });
  });
}
