// «Minute one. Every phone on Earth says, no signal.» Minuto uno: todos levantan el móvil, sin señal.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, gentada, camp, sombra, texto, letrero, prohibido, NORA, SAMIR } from "../comun.js";
const f = voz.frase(8);
export const empieza = "minute@8", MINUT = f.en("Minute"), FON = f.en("phone"), SENYAL = f.en("signal");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t, { a: "#ffd9a0" }); gentada(c, t, { y1: 1800 }); const n = t > f.en("no") - 0.1; [[NORA, 180, 820, 1], [SAMIR, 880, 840, -1]].forEach(([Q, x, H, d], i) => { sombra(c, x, 2136, 130); const hx = x + d * 130, hy = 1420 + 20 * Math.sin(t * 3 + i); gente(c, Q, { x, suelo: 2130, alto: H, pose: "quieto", cara: n ? "enfado" : "duda", miraY: -0.7, mira: d * 0.5, t: t + i, ...(d > 0 ? { manoD: [hx, hy + 60] } : { manoI: [hx, hy + 60] }) }); c.save(); c.translate(hx, hy); c.rotate(0.12 * Math.sin(t * 4 + i)); e.objeto(c, (c) => e.caja(c, -40, -74, 80, 148, 16, "#2b2a45")); c.restore(); }); const k = entra(t, FON - 0.3); movil(c, 540, 1620, 1.35 * k, t, { ang: 0.04 * Math.sin(t * 3), dentro: (c) => { c.fillStyle = "#e9efff"; c.fillRect(-140, -250, 280, 500); for (let i = 0; i < 4; i++) { c.fillStyle = "#c3c8dc"; c.beginPath(); c.roundRect(-92 + i * 50, 30 - i * 34 - 20, 36, 40 + i * 34, 8); c.fill(); } if (n) prohibido(c, 0, -30, 100, entra(t, f.en("no") - 0.05)); if (n) texto(c, 0, 150, "no signal", 52, { color: "#ff3b4e" }); } }); letrero(c, 540, 850, n ? "NO signal" : "MINUTE 1", 170, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? SENYAL - 0.25 : MINUT + 0.03), ang: -0.03 });
  });
}
