// «Six out of ten said yes.» Diez fichas: seis pulgares arriba y cuatro abajo, uno detrás de otro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, votos, setenta } from "../comun.js";
const f = voz.frase(5);
export const empieza = "six@5", SEIS = f.en("six"), SI = f.en("yes");
export function pinta(c, t) {
  const n = Math.min(6, Math.floor(p.rango(t, SEIS, SEIS + 0.54) * 6.99));
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.08], [f.hasta + 0.4, 1]])(t) }, () => {
    c.fillStyle = "#3a3f7c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#42488a"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 3700); votos(c, t, 6, SEIS - 0.05); letrero(c, 540, 800, `${n} / 10`, 190, { fondo: "#ffd23c", color: "#1f1b3d", k: 1 + 0.14 * p.latido(t, SI, 0.25), ang: -0.03 + 0.015 * Math.sin(t * 6) });
  });
}
