// «So. Two hands on the wheel. Hold it straight. Small moves.» Las dos manos de Lola agarran el volante, que da sacudidas; poco a poco queda recto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, alVolante, LOL, letrero, flecha } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", MANOS = f.en("hands"), RECTO = f.en("straight"), PEQUE = f.en("small");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [RECTO, 1.02], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const q = 1 - p.suaviza(p.rango(t, MANOS, RECTO + 0.2)), a = 0.55 * q * Math.sin(t * 14) + 0.05 * Math.sin(t * 4); alVolante(c, LOL, t, { giro: a, cara: q > 0.4 ? "grito" : "listo", vx: 1, op: { giro: 0.12 * q * Math.sin(t * 14), miraY: 0 } }); if (t > MANOS - 0.2) for (const s of [-1, 1]) flecha(c, 540 + s * 460, 1690, 150, s < 0 ? 0.4 : 2.74, "#8fe05c", { ancho: 60, k: entra(t, MANOS - 0.2) }); letrero(c, 540, 850, t > PEQUE - 0.1 ? "small moves" : t > RECTO - 0.2 ? "2. straight" : "1. two hands", 124, { fondo: t > PEQUE - 0.1 ? "#ffd23f" : "#8fe05c", k: entra(t, t > PEQUE - 0.1 ? PEQUE - 0.1 : t > RECTO - 0.2 ? RECTO - 0.2 : MANOS - 0.2), ang: -0.03 });
  });
}
