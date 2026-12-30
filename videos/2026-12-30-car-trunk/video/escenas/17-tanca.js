// «And tonight, you lock the car. Because he already picked his next spot.» De noche: Teo cierra el coche con el mando; el pequeño ya mira el maletero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, cul, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "and@17", TANCA = f.en("lock"), TRIAT = f.en("picked"), LLOC = f.en("spot");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a3785"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#353279"; for (let i = 0; i < 9; i++) c.fillRect(-60 + i * 150, -900, 75, 2900); c.fillStyle = "#57549c"; c.fillRect(-900, 1960, 2900, 1200); const l = t > TANCA && t < TANCA + 0.9 && Math.sin((t - TANCA) * 14) > 0; sombra(c, 680, 2060, 400); cul(c, 690, 2050, 1.0, {}); if (l) for (const q of [-1, 1]) { c.fillStyle = "rgba(255,120,120,0.5)"; p.circulo(c, 690 + q * 320, 1715, 110); c.fill(); } const n = t > TRIAT - 0.3; if (n) { const u = p.llega(p.rango(t, TRIAT - 0.3, LLOC)); sombra(c, 1180 - 270 * u, 2126, 120); gente(c, PETIT, { x: 1180 - 270 * u, suelo: 2120, alto: 640, pose: u < 1 ? "camina" : "piensa", cara: "listo", mira: -0.7, miraY: -0.2, t }); } sombra(c, 230, 2106, 170); gente(c, TEO, { x: 230, suelo: 2100, alto: 940, pose: "quieto", cara: n ? "susto" : "listo", mira: 0.9, t, manoD: [420, 1680] }); e.objeto(c, (c) => { e.caja(c, 396, 1590, 60, 100, 18, "#2b2a45"); e.bola(c, 426, 1625, 14, l ? "#ff3b4e" : "#565c86"); }); letrero(c, 540, 850, n ? "his NEXT spot" : "LOCK the car", n ? 126 : 136, { fondo: n ? "#ff3b4e" : "#8fe05c", color: n ? "#fff" : undefined, k: entra(t, n ? LLOC - 0.4 : TANCA - 0.15), ang: n ? 0.03 : -0.03 });
  });
}
