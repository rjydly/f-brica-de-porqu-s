// «So the car starts to spin. With you inside.» Desde arriba, el coche gira como una peonza sobre la carretera; dentro, Lola, bizca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, rayos, entra, COL, alVolante2, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", GIRA = f.en("spin"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1], [GIRA, 1.04], [TU - 0.2, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("with") - 0.05; if (!n) { const a = 5 * p.rango(t, f.desde, FIN) * (t - f.desde + 0.3); c.fillStyle = "#7ed08a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#565d7a"; c.fillRect(140, -900, 800, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 14; i++) c.fillRect(528, ((i * 280 + t * 900) % 3920) - 900, 24, 160); c.strokeStyle = "#33324f"; c.lineWidth = 26; for (const R of [250, 320]) { c.beginPath(); for (let i = 0; i < 40; i++) c.lineTo(540 + Math.cos(a - i * 0.12) * R, 1520 + Math.sin(a - i * 0.12) * R); c.stroke(); } c.save(); c.translate(540, 1520); c.rotate(a); e.objeto(c, (c) => { for (const x of [-150, 104]) for (const y of [-200, 120]) e.caja(c, x, y, 46, 96, 16, "#2b2a45"); e.caja(c, -140, -290, 280, 580, 90, COL); e.caja(c, -106, -110, 212, 260, 50, "#dff3ff"); e.caja(c, -110, -286, 60, 30, 10, "#ffe27a"); e.caja(c, 50, -286, 60, 30, 10, "#ffe27a"); }); ojos(c, 0, -190, 1, t, { boca: "o", cejas: -0.8, mira: Math.cos(t * 12), miraY: Math.sin(t * 12) }); c.restore(); letrero(c, 540, 850, "WHOOOA", 150, { fondo: "#ff9cc0", k: entra(t, GIRA - 0.2), ang: 0.05 * w }); return; } rayos(c, t * 14, "#ffd6e6", "#ffb8d4", 1500); const g = alVolante2(c, t); for (let i = 0; i < 5; i++) { const a = t * 6 + i * 1.257; e.objeto(c, (c) => e.pieza(c, (q) => p.estrella(q, g.cabeza[0] + Math.cos(a) * 300, g.cabeza[1] - 210 + Math.sin(a) * 60, 5, 46, 20, a), "#ffd23f")); }
  });
}
