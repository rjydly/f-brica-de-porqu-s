// «Now stop. And give your eyes a few seconds.» Los ojos se acostumbran: poco a poco aparece el maletero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, tirador, dins, teoDins, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "now@6", PARA = f.en("stop"), ULLS = f.en("eyes"), SEGONS = f.en("seconds");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, ULLS - 0.2, FIN + 0.2)); dins(c, t, { llum: 0.12 + 0.5 * u, b: 0.35 * u }); teoDins(c, t, { cara: "duda", mira: 0.9 * Math.sin(t * 1.8), miraY: -0.4, fosc: 0.8 - 0.45 * u, manoI: [340, 1800], manoD: [540, 1800] }); if (u > 0.5) tirador(c, 850, 1330, 0.34, t, (u - 0.5) * 2); const N = Math.max(0, Math.min(3, Math.floor((t - SEGONS + 0.9) / 0.35) + 1)); if (t > ULLS) for (let i = 0; i < 3; i++) { c.fillStyle = i < N ? "#ffd23f" : "rgba(255,255,255,0.25)"; p.circulo(c, 430 + i * 110, 1010, 30); c.fill(); } const n = t > ULLS - 0.2; letrero(c, 540, 850, n ? "let your EYES adjust" : "now STOP", n ? 92 : 156, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? ULLS - 0.1 : PARA - 0.1), ang: -0.03 });
  });
}
