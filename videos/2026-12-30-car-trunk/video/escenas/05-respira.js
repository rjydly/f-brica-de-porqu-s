// «First, breathe. A trunk isn't airtight. You have air.» Teo respira; el aire entra por las rendijas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dins, teoDins, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "first@5", RESPIRA = f.en("breathe"), AIRE = f.en("air"), TENS = f.en("have");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t, { llum: 0.7 }); const b = Math.sin(t * 2.6); for (let i = 0; i < 6; i++) { const q = (t * 0.5 + i / 6) % 1, y = 1180 + i * 130; c.strokeStyle = "rgba(170,220,255," + 0.8 * Math.sin(q * 3.14) + ")"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(1100 - 620 * q - k * 30, y + 16 * Math.sin(k + t * 4)); c.stroke(); } teoDins(c, t, { alto: 900 * (1 + 0.02 * b), cara: b > 0 ? "ahogo" : "feliz", mira: 0.2, fosc: 0.3, manoI: [370, 1760], manoD: [500, 1760] }); const n = t > AIRE - 0.5 || t > TENS - 0.1; letrero(c, 540, 850, n ? "you HAVE air" : "BREATHE", n ? 132 : 170, { fondo: n ? "#8fe05c" : "#8fc3ff", k: entra(t, n ? TENS - 0.05 : RESPIRA - 0.1), ang: n ? 0.03 : -0.03 });
  });
}
