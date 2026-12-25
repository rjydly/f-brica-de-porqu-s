// «Stopped? Now you can turn off the engine. Now you can also scream.» Todo quieto; Teo gira la llave, sonríe... y grita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, alVolante, llave, tiembla } from "../comun.js";
const f = voz.frase(12);
export const empieza = "stopped@12", APAGA = f.en("off"), GRITA = f.en("scream");
export function pinta(c, t) {
  const g = t > GRITA - 0.1, u = p.suaviza(p.rango(t, f.en("turn") - 0.2, APAGA)), a = 1.2 * p.suaviza(p.rango(t, APAGA - 0.1, APAGA + 0.2)), [dx, dy] = tiembla(t, GRITA - 0.1, 0.8, 26), w = Math.sin(t * 3);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [APAGA, 1.04], [GRITA - 0.12, 1.06], [GRITA, 1.18], [f.hasta + 0.4, 1.24]])(t) }, () => {
    alVolante(c, TEO, t, { cara: g ? "grito" : t > APAGA + 0.1 ? "contento" : "ahogo", mira: g ? 0 : 0.6 * u, op: { giro: g ? 0.02 * Math.sin(t * 45) : 0.015 * w, ...(u > 0 && !g ? { manoD: [p.mezcla(700, 770, u), p.mezcla(1815, 1720, u)] } : {}) } }); llave(c, 860, 1790, 0.82, a, t, { boca: a > 0.6 ? null : "feliz", mira: -0.7 }); if (g) { const [x, y] = [540, 1330]; c.strokeStyle = "#ff5c3d"; c.lineCap = "round"; c.lineWidth = 20; for (let i = 0; i < 12; i++) { const b = i * 0.5236 + 0.2, q = 30 * Math.sin(t * 40 + i); c.beginPath(); c.moveTo(x + Math.cos(b) * (330 + q), y + Math.sin(b) * (330 + q)); c.lineTo(x + Math.cos(b) * (430 + q), y + Math.sin(b) * (430 + q)); c.stroke(); } }
  });
}
