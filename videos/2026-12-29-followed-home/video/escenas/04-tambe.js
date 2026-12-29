// «The footsteps cross too.» La silueta cruza por el mismo paso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, planta, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", PASSOS = f.en("footsteps"), TAMBE = f.en("too");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde - 0.1, FIN + 0.2); planta(c, t, 0.44 + 0.08 * u, 0.08 + 0.3 * u); letrero(c, 540, 850, t > TAMBE - 0.25 ? "they cross TOO" : "step. step.", 118, { fondo: t > TAMBE - 0.25 ? "#ff3b4e" : "#fff", color: t > TAMBE - 0.25 ? "#fff" : undefined, k: entra(t, t > TAMBE - 0.25 ? TAMBE - 0.15 : PASSOS - 0.1), ang: 0.03 });
  });
}
