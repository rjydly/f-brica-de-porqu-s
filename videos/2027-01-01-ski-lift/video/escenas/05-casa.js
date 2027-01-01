// «And you're as high as a house. Your legs would lose.» Una casa al lado de la silla: la misma altura.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, serra, cable, cadira, germans, letrero, flecha } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", ALTA = f.en("high"), CASA = f.en("house"), CAMES = f.en("legs"), PERD = f.en("lose");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 0, y: 2040, pins: 0 }); cable(c, 290, 1010); cadira(c, 290, 1010, 0.62, t, {}, (c) => germans(c, t, { g: { cara: "susto", miraY: 0.7 }, k: { cara: "susto", mira: 0.6 } })); const u = p.rebota(p.rango(t, CASA - 0.35, CASA)); if (t > CASA - 0.35) { c.save(); c.translate(790, 2070); c.scale(0.96, 0.96 * u); e.objeto(c, (c) => { e.caja(c, -200, -560, 400, 560, 12, "#ffe2b0"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-260, -540], [0, -780], [260, -540]], 18), "#e8705c"); e.caja(c, -60, -190, 120, 190, 10, "#8a5a3c"); for (const [a, b] of [[-150, -470], [50, -470], [-150, -290], [70, -290]]) e.caja(c, a, b, 90, 100, 8, "#8fd0f0"); }); c.restore(); } const k = p.llega(p.rango(t, ALTA - 0.1, ALTA + 0.3)); c.strokeStyle = "#ff3b4e"; c.lineWidth = 16; c.lineCap = "round"; c.setLineDash([6, 34]); c.beginPath(); c.moveTo(540, 2040); c.lineTo(540, 2040 - 620 * k); c.stroke(); c.setLineDash([]); if (k > 0.9) { flecha(c, 540, 1480 + 10 * Math.sin(t * 6), 90, -1.571, "#ff3b4e", { ancho: 70 }); } const m = t > CAMES - 0.2; letrero(c, 540, 850, m ? "legs: LOSE" : t > CASA - 0.3 ? "high as a HOUSE" : "how HIGH?", m ? 158 : t > CASA - 0.3 ? 108 : 156, { fondo: m ? "#ff3b4e" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? CAMES - 0.15 : t > CASA - 0.3 ? CASA - 0.25 : ALTA - 0.2), ang: -0.03 });
  });
}
