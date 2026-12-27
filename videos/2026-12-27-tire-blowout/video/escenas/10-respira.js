// «You just stay in your lane. And breathe.» Lola, con el coche recto entre las líneas, coge aire y se hincha; lo suelta despacio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, alVolante, LOL, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", CARRIL = f.en("lane"), RESPIRA = f.en("breathe");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CARRIL, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const k = Math.max(0, Math.sin((t - f.desde) * 3.2)); alVolante(c, LOL, t, { giro: 0.06 * Math.sin(t * 3), cara: k > 0.4 ? "feliz" : "dormido", vx: 0.5, op: { alto: 1080 + 50 * k, giro: 0.02 * w } }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; c.fillStyle = "rgba(255,255,255," + 0.85 * (1 - q) * (1 - k) + ")"; p.nube(c, 540 + s * (170 + 260 * q), 1530 - 40 * q, 90 + 90 * q, 60 + 60 * q); c.fill(); } letrero(c, 540, 850, t > RESPIRA - 0.15 ? "innn... ouuut" : "stay in your lane", t > RESPIRA - 0.15 ? 112 : 104, { fondo: t > RESPIRA - 0.15 ? "#8fdcff" : "#ffd23f", k: entra(t, t > RESPIRA - 0.15 ? RESPIRA - 0.15 : CARRIL - 0.3), ang: -0.02 });
  });
}
