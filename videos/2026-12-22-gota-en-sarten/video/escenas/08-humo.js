// «Envíaselo a quien espera a que la sartén eche humo para cocinar.»
// Una sartén oscura suelta columnas grandes y claras de humo gris desde el primer fotograma (contrastando claramente
// con la sartén al rojo de la escena anterior); la gota da un último bote brillante y sale patinando de la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, humo, sarten } from "../comun.js";

export const empieza = "enviaselo@12";

const F12 = voz.frase(12);
const T_ESPERA = F12.en("espera");
const T_SARTEN = F12.en("sarten");
export const HUMO = F12.en("humo");
export const BOTE_FINAL = T_SARTEN + 0.14;
export const SALE = F12.en("cocinar");

const SUELO = 1310;

export function pinta(c, t) {
  e.fondo(c, { disco: [540, 1080, 470] });

  // la sartén oscura fría-templada contrasta fuerte con el rojo vivo anterior
  const calor = p.entre(t, F12.desde, HUMO, 0.06, 0.24, p.suaviza);
  sarten(c, SUELO, t, { x0: -40, x1: 1120, mango: "der", calor, fuego: 0.85, brilloCalor: false });

  // columnas densas y claras de humo gris visibles desde el primer fotograma
  const opHumo = p.entre(t, F12.desde, HUMO + 0.15, 0.72, 1.0, p.llega);
  humo(c, 300, SUELO - 68, t, F12.desde - 1.2, { n: 6, alto: 450, ancho: 48, r: 52, color: "#aba79f", velocidad: 0.9, ciclo: true, opacidad: opHumo });
  humo(c, 540, SUELO - 68, t + 0.45, F12.desde - 1.2, { n: 6, alto: 490, ancho: 56, r: 58, color: "#aba79f", velocidad: 0.95, ciclo: true, opacidad: opHumo });
  humo(c, 780, SUELO - 68, t + 0.9, F12.desde - 1.2, { n: 6, alto: 430, ancho: 44, r: 50, color: "#aba79f", velocidad: 0.85, ciclo: true, opacidad: opHumo });

  const gx = p.recorrido([
    [F12.desde - 0.03, 270],
    [T_ESPERA, 320],
    [BOTE_FINAL, 520],
    [SALE - 0.1, 640],
    [SALE + 0.65, 1280],
  ])(t);

  if (gx < 1230) {
    const uBote = p.rango(t, BOTE_FINAL, BOTE_FINAL + 0.52);
    const arcoBote = uBote > 0 && uBote < 1 ? 4 * uBote * (1 - uBote) : 0;
    const uPrev = p.rango(t, T_ESPERA - 0.1, T_ESPERA + 0.36);
    const arcoPrev = uPrev > 0 && uPrev < 1 ? 4 * uPrev * (1 - uPrev) : 0;

    const yGota = SUELO - 170 - 110 * arcoPrev - 165 * arcoBote;
    const aplasta = 0.28 * p.latido(t, BOTE_FINAL + 0.02, 0.07) - 0.12 * arcoBote;

    cojinVapor(c, gx, SUELO - 68, 165, 36, t, { escudo: 0.35, opacidad: 0.9 });

    if (t > SALE - 0.15) {
      for (let i = 1; i <= 3; i++) {
        bolitaVapor(c, gx - i * 48, SUELO - 78, 16 - i * 3, 0.75 - i * 0.2);
      }
    }

    e.objeto(c, (g) => gota(g, gx, yGota, 108, {
      aplasta,
      rot: arcoBote * -0.14,
      tiembla: 0.4,
      t,
      calorBase: 0.45,
    }));
  }
}
