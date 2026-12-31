// «Day two. Nobody is working. Anywhere. Because everybody is here.» Día dos: panadería, oficina y hospital vacíos, con el cartel de Rhode Island.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, texto, letrero, NORA } from "../comun.js";
const f = voz.frase(11);
export const empieza = "day@11", DIA = f.en("Day"), NINGU = f.en("Nobody"), ENLLOC = f.en("Anywhere"), AQUI = f.en("here");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("because") - 0.1; if (n) { camp(c, t, { a: "#ff9a7a" }); gentada(c, t, { y0: 1230, y1: 1980 }); sombra(c, 540, 2136, 160); gente(c, { ...NORA, ropa: "#8fc3ff", franja: "#fff" }, { x: 540, suelo: 2130, alto: 860, pose: "saluda", cara: "preocupado", t }); letrero(c, 540, 850, "they're all HERE", 106, { fondo: "#ff3b4e", color: "#fff", k: entra(t, AQUI - 0.35), ang: -0.03 }); return; } c.fillStyle = "#b8c4e0"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#8d95b3"; c.fillRect(-900, 2010, 2900, 1200); [["BAKERY", "#ff9ec2", 40], ["OFFICE", "#8fc3ff", 390], ["BANK", "#8fe05c", 740]].forEach(([s, col, x], i) => { const H = [720, 860, 660][i]; e.objeto(c, (c) => { e.caja(c, x, 2010 - H, 310, H, 14, col); e.caja(c, x + 24, 2010 - H + 34, 262, 110, 10, "#fff"); e.caja(c, x + 95, 1750, 120, 260, 8, "#565c86"); }); texto(c, x + 155, 2010 - H + 92, s, 58); const k = entra(t, NINGU + i * 0.14); c.save(); c.translate(x + 155, 1690); c.rotate(0.12 * Math.sin(t * 3 + i)); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -100, -42, 200, 84, 12, "#ff3b4e")); texto(c, 0, 4, "CLOSED", 48, { color: "#fff" }); c.restore(); }); const u = (t * 330) % 1500 - 200; c.save(); c.translate(u, 2070 - 40 * Math.abs(Math.sin(t * 5))); c.rotate(t * 6); c.strokeStyle = "#a8703c"; c.lineWidth = 9; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(0, 0, 24 + i * 6, i, i + 3.6); c.stroke(); } c.restore(); const m = t > ENLLOC - 0.1; letrero(c, 540, 850, m ? "ANYWHERE" : t > NINGU - 0.1 ? "NOBODY works" : "DAY 2", m ? 176 : t > NINGU - 0.1 ? 128 : 200, { fondo: m ? "#fff" : t > NINGU - 0.1 ? "#fff" : "#ffd23f", k: entra(t, m ? ENLLOC - 0.1 : t > NINGU - 0.1 ? NINGU - 0.05 : DIA + 0.03), ang: 0.03 });
  });
}
