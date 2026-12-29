// «You cross back. So do they. Nobody does that by accident.» Nora vuelve a cruzar y la silueta también: dos rastros idénticos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, planta, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "you@5", TORNA = f.en("back"), ELLS = f.en("they"), MAI = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MAI, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = 0.52 + 0.36 * p.suaviza(p.rango(t, f.desde, MAI)) + 0.03 * p.rango(t, MAI, FIN), b = 0.38 + 0.34 * p.suaviza(p.rango(t, ELLS - 0.4, MAI + 0.5)); planta(c, t, a, b); letrero(c, 540, 850, t > MAI - 0.1 ? "not by ACCIDENT" : t > ELLS - 0.1 ? "so do THEY" : "cross back", t > MAI - 0.1 ? 108 : 130, { fondo: t > MAI - 0.1 ? "#ff3b4e" : "#fff", color: t > MAI - 0.1 ? "#fff" : undefined, k: entra(t, t > MAI - 0.1 ? MAI : t > ELLS - 0.1 ? ELLS - 0.05 : TORNA - 0.15), ang: -0.03 });
  });
}
