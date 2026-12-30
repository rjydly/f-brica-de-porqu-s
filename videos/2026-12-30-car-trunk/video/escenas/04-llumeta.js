// «Almost everyone kicks and screams. And almost everyone misses one small light.» Golpes por dentro; en una esquina, un puntito verde que nadie mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, tirador, dins, teoDins, cop1, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "almost@4", COPS = f.en("kicks"), PERD = f.en("misses"), LLUM = f.en("light");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PERD, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PERD - 0.4; dins(c, t, { llum: 0.45, b: n ? 0.4 : 0, cop: n ? 0 : Math.max(0, Math.sin(t * 11)) }); teoDins(c, t, { cara: "grito", mira: -0.7, giro: 0.05 * Math.sin(t * (n ? 9 : 20)), manoI: [290, 1480 + 40 * Math.sin(t * 14)], manoD: [560, 1500 - 40 * Math.sin(t * 14)], fosc: 0.5 }); if (n) { tirador(c, 850, 1330, 0.34, t, 1); c.strokeStyle = "#9dff6a"; c.lineWidth = 12; const k = entra(t, LLUM - 0.2); if (k > 0) { p.circulo(c, 850, 1330, 150 * k + 8 * w); c.stroke(); } } else for (let i = 0; i < 4; i++) cop1(c, 760 + (i % 2) * 90, 1330 + (i % 3) * 80, t, COPS - 0.2 + i * 0.35, i % 2 ? "HEEEY" : "BAM", i % 2 ? 0.1 : -0.12); letrero(c, 540, 850, n ? "1 small LIGHT" : "kick. scream.", 124, { fondo: n ? "#9dff6a" : "#fff", k: entra(t, n ? LLUM - 0.25 : COPS - 0.1), ang: -0.03 });
  });
}
