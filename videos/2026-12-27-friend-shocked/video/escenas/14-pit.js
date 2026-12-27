// «Not breathing, not moving? Push hard and fast in the middle of the chest, until help comes.» Sobre un muñeco de prácticas, Lola empuja con los brazos rectos, fuerte y rápido, al ritmo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, fondo, entra, LOL, texto, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "not@14", RESPIRA = f.en("breathing"), FORT = f.en("hard"), RAPID = f.en("fast"), MIG = f.en("middle");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [FORT, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd6e6", "#ffc8de", 1960, "#d98ab0"); const n = t > f.en("push") - 0.05, b = n ? Math.max(0, Math.sin(t * 11.5)) : 0, y = 1790 + 44 * b; gente(c, LOL, { x: 540, suelo: 2150 + 34 * b, alto: 1000, pose: "quieto", cara: n ? "enfado" : "preocupado", mira: -0.3, miraY: 0.8, t, manoI: [515, y - 10], manoD: [565, y - 10] }); e.objeto(c, (c) => { e.caja(c, -100, 1960, 1300, 60, 20, "#8a7ae0"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(270, 1800); g.quadraticCurveTo(540, 1790 + 100 * b, 820, 1800); g.quadraticCurveTo(880, 1960, 820, 1960); g.lineTo(270, 1960); g.quadraticCurveTo(220, 1880, 270, 1800); g.closePath(); }, "#7fd6c8"); e.caja(c, 220, 1850, 90, 80, 20, "#e8eef8"); e.bola(c, 140, 1850, 120, "#e8eef8"); }); ojos(c, 140, 1840, 0.9, t, { boca: "o", cierra: 1 }); texto(c, 720, 1890, "DUMMY", 58, { color: "#fff" });  if (n) { const q = (t * 11.5 / 6.283) % 1; c.strokeStyle = "rgba(255,59,78," + (1 - q) + ")"; c.lineWidth = 16; c.beginPath(); c.arc(540, 1800, 110 + 200 * q, 0, 7); c.stroke(); } letrero(c, 540, 850, n ? "HARD + FAST" : "not breathing?", 124, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: n ? entra(t, FORT - 0.15) * (1 + 0.05 * b) : entra(t, RESPIRA - 0.2), ang: -0.03 });
  });
}
