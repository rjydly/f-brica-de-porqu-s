// «First, make sure. Cross the street.» Desde arriba: Nora cruza la calle por el paso de peatones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, planta, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "first@3", SEGURA = f.en("sure"), CREUA = f.en("cross");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.mezcla(0.06, 0.2, p.rango(t, f.desde, CREUA)) + 0.24 * p.suaviza(p.rango(t, CREUA - 0.1, FIN + 0.1)); planta(c, t, u, 0.02 + 0.06 * p.rango(t, f.desde, FIN)); letrero(c, 540, 850, t > CREUA - 0.2 ? "cross the street" : "make SURE", t > CREUA - 0.2 ? 112 : 136, { fondo: t > CREUA - 0.2 ? "#8fe05c" : "#fff", k: entra(t, t > CREUA - 0.2 ? CREUA - 0.1 : SEGURA - 0.2), ang: -0.03 });
  });
}
