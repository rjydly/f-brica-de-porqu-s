// «And somebody runs for the box on the wall. The one with the little heart. You open it, and it talks.» La vecina corre con el desfibrilador; al abrirlo, habla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, VEINA, cuina, capsa, sombra, rayas, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", CORRE = f.en("runs"), CAPSA = f.en("box"), COR = f.en("heart"), OBRE = f.en("open"), PARLA = f.en("talks");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAPSA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const m = t > OBRE - 0.3; if (!m) { c.fillStyle = "#a8c8e8"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#8fb4d8"; c.fillRect(-900, 1700, 2900, 400); c.fillStyle = "#6a7fa8"; c.fillRect(-900, 2060, 2900, 1200); const q = (t - f.desde) * 420; for (let i = 0; i < 6; i++) { const X = ((i * 420 - q) % 2100 + 2100) % 2100 - 420; e.objeto(c, (c) => { e.caja(c, X, 1230, 230, 830, 12, "#e8a06a"); e.bola(c, X + 190, 1660, 16, "#ffd23f"); }); } const u = p.llega(p.rango(t, CAPSA - 0.4, CAPSA)); if (u > 0) capsa(c, p.mezcla(1400, 800, u), 1500, 1.0 * (1 + 0.05 * p.latido(t, COR, 0.3)), t); rayas(c, t, { y0: 1200, y1: 2050, n: 9, dir: -1, color: "rgba(255,255,255,0.45)" }); sombra(c, 340, 2130, 170); gente(c, VEINA, { x: 340, suelo: 2120 - 26 * Math.abs(Math.sin(t * 12)), alto: 920, pose: "corre", ritmo: 1.3, cara: "grito", mira: 0.8, t }); letrero(c, 540, 850, t > COR - 0.3 ? "the little HEART" : t > CAPSA - 0.2 ? "the BOX!" : "somebody RUNS", t > COR - 0.3 ? 110 : t > CAPSA - 0.2 ? 176 : 112, { fondo: t > COR - 0.3 ? "#ff9ec2" : "#ffd23f", k: entra(t, t > COR - 0.3 ? COR - 0.25 : t > CAPSA - 0.2 ? CAPSA - 0.15 : CORRE - 0.2), ang: -0.03 }); return; } cuina(c, t); const n = t > PARLA - 0.3; sombra(c, 250, 2130, 150); gente(c, VEINA, { x: 220, suelo: 2124, alto: 860, pose: "quieto", cara: n ? "susto" : "listo", mira: 0.8, t }); capsa(c, 700, 1700, 1.35 * (1 + 0.02 * (n ? Math.sin(t * 14) : 0)), t, { obert: 1 }); if (n) { for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.strokeStyle = "rgba(47,174,107," + (1 - q) + ")"; c.lineWidth = 14; p.circulo(c, 700, 1620, 330 + 200 * q); c.stroke(); } } letrero(c, 540, 850, n ? "it TALKS to you" : "OPEN it", n ? 112 : 180, { fondo: "#8fe05c", k: entra(t, n ? PARLA - 0.2 : OBRE - 0.2), ang: 0.03 });
  });
}
