// «And then, air. Cold air. And your friend, still holding your hand.» Las dos, fuera, de noche, respiran hondo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, nit, sombra, corazones, letrero, IRIS, LOLA } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", AIRE = f.en("air"), FRED = f.en("Cold"), MA = f.en("hand");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t); const b = 1 + 0.025 * Math.sin(t * 3); for (let i = 0; i < 6; i++) { const q = (t * 0.4 + i / 6) % 1; c.strokeStyle = "rgba(190,225,255," + 0.7 * Math.sin(q * 3.14) + ")"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 8; k++) c.lineTo(-100 + 1200 * q + k * 34, 1120 + i * 120 + 18 * Math.sin(k * 0.9 + t * 4)); c.stroke(); } sombra(c, 330, 2096, 180); sombra(c, 750, 2096, 180); const n = t > f.en("and", 2) - 0.1; gente(c, IRIS, { x: 330, suelo: 2090, alto: 980 * b, pose: "quieto", cara: n ? "contento" : "feliz", mira: n ? 0.9 : 0, miraY: n ? 0 : -0.7, t, manoD: [535, 1720] }); gente(c, LOLA, { x: 750, suelo: 2090, alto: 940 * b, pose: "quieto", cara: n ? "contento" : "ahogo", mira: n ? -0.9 : 0, miraY: n ? 0 : -0.7, t: t + 0.6, manoI: [545, 1730] }); if (n) corazones(c, 540, 1560, t); letrero(c, 540, 850, n ? "still holding on" : t > FRED - 0.1 ? "COLD air" : "AIR", n ? 114 : t > FRED - 0.1 ? 150 : 190, { fondo: n ? "#ff9ec2" : "#8fc3ff", k: entra(t, n ? MA - 0.3 : t > FRED - 0.1 ? FRED : AIRE - 0.1), ang: n ? 0.03 : -0.03 });
  });
}
