// «Kneel next to him. One hand on top of the other. Center of the chest.» El pecho con una diana: una mano sobre la otra, en el centro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, FILLA, cuina, pareTerra, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "kneel@8", AGENOLLA = f.en("Kneel"), MA = f.en("hand"), SOBRE = f.en("other"), CENTRE = f.en("Center");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < MA - 0.35) { cuina(c, t); sombra(c, 420, 2050, 420); const u = p.llega(p.rango(t, AGENOLLA - 0.1, AGENOLLA + 0.25)); gente(c, FILLA, { x: 600, suelo: 1980, alto: 880, pose: ["quieto", "agachado", u], cara: "listo", mira: -0.6, miraY: 0.6, t }); pareTerra(c, 470, 2050, 0.95, t); letrero(c, 540, 850, "KNEEL", 200, { fondo: "#fff", k: entra(t, AGENOLLA), ang: -0.03 }); return; } const n = t > CENTRE - 0.2; fondo(c, "#8fd6c4", "#86cdbb"); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-60, 2400); g.lineTo(-20, 1560); g.quadraticCurveTo(40, 1400, 300, 1370); g.lineTo(780, 1370); g.quadraticCurveTo(1040, 1400, 1100, 1560); g.lineTo(1140, 2400); g.closePath(); }, "#63c132"); e.pieza(c, (g) => p.ovalo(g, 540, 1376, 190, 54), "#4f9c28"); e.pieza(c, (g) => p.ovalo(g, 540, 1366, 130, 34), "#eeb083"); }); c.fillStyle = "#fff"; c.fillRect(-30, 1960, 1140, 60); const k = n ? 1 + 0.04 * Math.sin(t * 7) : 0.85; for (const [R, col] of [[230, "#ff3b4e"], [160, "#fff"], [90, "#ff3b4e"]]) { c.fillStyle = col; c.globalAlpha = n ? 1 : 0.4; p.circulo(c, 540, 1720, R * k); c.fill(); } c.globalAlpha = 1; const a = p.llega(p.rango(t, MA - 0.3, MA)), b = p.llega(p.rango(t, SOBRE - 0.35, SOBRE)); const y = n ? 1720 : 1640; e.objeto(c, (c) => { tira(c, [p.mezcla(-200, 300, a), 1180, 420, 1400, 500, y - 50], 110, "#f2559a"); e.caja(c, 430, p.mezcla(1200, y - 60, a), 220, 130, 56, "#eeb083"); }); if (b > 0) e.objeto(c, (c) => { tira(c, [p.mezcla(1300, 800, b), 1160, 680, 1400, 590, y - 110], 110, "#f2559a"); e.caja(c, 440, p.mezcla(1160, y - 130, b), 220, 120, 54, "#eeb083"); }); letrero(c, 540, 850, n ? "CENTER of the chest" : "hand ON hand", n ? 92 : 130, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? CENTRE - 0.1 : SOBRE - 0.3), ang: 0.03 });
  });
}
