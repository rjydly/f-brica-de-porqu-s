// «And a crowd this tight stops acting like people. It acts like water. A wave comes.» Desde arriba: la multitud se mueve como el agua; llega una ola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dalt, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", GENT = f.en("people"), AIGUA = f.en("water"), ONA = f.en("wave");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ONA, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t > AIGUA - 0.1, u = p.rango(t, AIGUA - 0.4, ONA); dalt(c, t, { d: 138, ona: 0.25 + 1.5 * u }); if (a) { c.fillStyle = "rgba(76,141,255," + 0.32 * p.rango(t, AIGUA - 0.1, AIGUA + 0.3) + ")"; c.fillRect(-900, 900, 2900, 2000); for (let i = 0; i < 4; i++) { const X = ((t * 520 + i * 420) % 1700) - 300; c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); for (let y = 960; y <= 2260; y += 50) c.lineTo(X + 34 * Math.sin(y / 120 + t * 3), y); c.stroke(); } } const i = t > ONA - 0.35 ? 2 : a ? 1 : 0; letrero(c, 540, 850, ["not people...", "WATER", "a WAVE!"][i], [126, 180, 168][i], { fondo: ["#fff", "#8fc3ff", "#ffd23f"][i], k: entra(t, [GENT - 0.2, AIGUA - 0.05, ONA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
