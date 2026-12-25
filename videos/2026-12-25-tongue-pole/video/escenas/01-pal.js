// «Your tongue is stuck to a frozen pole. Never pull.» Teo pegado a la farola; tira con todo el cuerpo y la lengua se estira como un chicle; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEU, calle, farola, letrero, pegado, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PEGADA = f.en("stuck"), NUNCA = f.en("never"), TIRA = f.en("pull");
export function pinta(c, t) {
  const u = t > NUNCA ? 0.4 : p.recorrido([[0, 0.15], [PEGADA, 0.3], [PEGADA + 0.25, 1], [PEGADA + 0.7, 0.2], [NUNCA - 0.5, 1], [NUNCA, 0.4]])(t), w = Math.sin(t * 24) * u;
  p.pantalla(c, { x: 540 + 4 * w, y: 1200, zoom: p.recorrido([[0, 1.18], [PEGADA, 1.04], [NUNCA, 1], [TIRA, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    calle(c, t); sombra(c, 800, 2004, 150); farola(c, 800, 2000, 1.12, t, { boca: "o", cejas: -0.7, mira: -0.8, miraY: 0.2, ang: -0.03 * u }); const X = 470 - 150 * u; sombra(c, X, 2004, 170); pegado(c, TEU, { x: X, suelo: 2000, alto: 920, pose: "quieto", cara: "grito", mira: 0.8, giro: -0.16 * u + 0.05, t, manoI: [X - 170, 1500 + 14 * w], manoD: [X + 170, 1660 + 14 * w] }, 728, { estira: u, w: 56 }); if (t < NUNCA - 0.1 && t > PEGADA - 0.1) letrero(c, 540, 870, "thtuck!", 126, { fondo: "#bfe8ff", k: p.rebota(p.rango(t, PEGADA - 0.1, PEGADA + 0.1)), ang: -0.03 }); prohibido(c, 545, 1420, 220, t > TIRA - 0.1 ? p.rebota(p.rango(t, TIRA - 0.1, TIRA + 0.1)) : 0);
  });
}
