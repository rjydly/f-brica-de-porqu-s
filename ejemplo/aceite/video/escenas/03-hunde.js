// «Oil floats, so the water sinks straight to the bottom of the pan.» La sartén cortada: las gotas atraviesan el fuego y el aceite hasta el fondo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { CORTE, agua, corte } from "../comun.js";

export const empieza = "oil@3";
const F = voz.frase(3);
export const ENTRA = F.en("water"), FONDO = F.en("bottom");

export const GOTAS = [[540, 105, 0], [330, 74, 0.14], [760, 82, 0.08], [215, 52, 0.24], [870, 56, 0.2]];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: p.recorrido([[F.desde, 960], [ENTRA, 960], [FONDO + 0.2, 1040]])(t), zoom: p.recorrido([[F.desde, 1], [ENTRA, 1], [FONDO + 0.2, 1.12]])(t) }, () => {
    corte(c, t, { calor: 0.2 }, () => {
      for (const [x, r, d] of GOTAS) {
        const cae = p.entre(t, F.desde - 0.1 + d, ENTRA + d * 0.5, 480, CORTE.arriba - 40, p.parte), hunde = p.entre(t, ENTRA + d * 0.5, FONDO + d, 0, CORTE.fondo - r - 14 - (CORTE.arriba - 40));
        agua(c, x + 14 * Math.sin(t * 4 + x), cae + hunde, r, t, { susto: p.rango(t, FONDO - 0.4, FONDO) });
      }
    });
    e.rotulo(c, 640, 905, "OIL", { opacidad: p.visible(t, F.en("oil"), 99, 0.12) });
    if (t > ENTRA + 0.5) e.flecha(c, 160, 960, 160, 1230, { u: p.llega(p.rango(t, ENTRA + 0.5, FONDO)), papel: "claro", grosor: 20 });
  });
}
