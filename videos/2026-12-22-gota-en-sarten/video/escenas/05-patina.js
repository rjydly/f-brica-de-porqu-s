// «Además, casi sin roce, patina como un disco sobre aire.»
// La sartén al rojo entera con la gota flotante patinando de borde a borde; debajo entra la pista perforada con
// chorritos de aire y un disco de hockey sobre aire deslizando en paralelo a la gota.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, discoAire, gota, pistaAire, sarten } from "../comun.js";

export const empieza = "ademas@9";

const F9 = voz.frase(9);
export const PATINA = F9.en("patina");
export const DISCO = F9.en("disco");
const T_AIRE = F9.en("aire");
const FIN = voz.frase(10).desde - 0.03;

const Y_SARTEN = 980;
const Y_PISTA = 1355;

const camara = (t) => ({
  x: 540,
  y: p.recorrido([[F9.desde - 0.03, 955], [PATINA - 0.2, 1020], [DISCO, 1080], [FIN - 0.22, 1080]])(t),
  zoom: p.recorrido([[F9.desde - 0.03, 1.03], [PATINA - 0.2, 0.98], [DISCO, 0.94], [FIN - 0.22, 0.94]])(t),
});

export function pinta(c, t) {
  e.fondo(c, { disco: [540, 1040, 480] });

  p.pantalla(c, camara(t), () => {
    const xMov = p.recorrido([
      [F9.desde - 0.03, 250],
      [F9.en("roce"), 830],
      [PATINA + 0.15, 220],
      [DISCO + 0.18, 840],
      [FIN - 0.24, 540],
    ])(t);

    // ---- ARRIBA: LA SARTÉN AL ROJO Y LA GOTA PATINANDO ----
    sarten(c, Y_SARTEN, t, { x0: 45, x1: 1035, mango: false, calor: 1, fuego: 0.95 });

    const yGota = Y_SARTEN - 154;
    cojinVapor(c, xMov, Y_SARTEN - 54, 172, 36, t, { escudo: 0.45 });

    for (let i = 1; i <= 4; i++) {
      const tAnt = Math.max(F9.desde, t - i * 0.06);
      const xAnt = p.recorrido([
        [F9.desde - 0.03, 250],
        [F9.en("roce"), 830],
        [PATINA + 0.15, 220],
        [DISCO + 0.18, 840],
        [FIN - 0.24, 540],
      ])(tAnt);
      if (Math.abs(xAnt - xMov) > 12) {
        bolitaVapor(c, xAnt, Y_SARTEN - 64 - i * 4, 15 - i * 2.5, (1 - i * 0.2) * 0.65);
      }
    }

    e.objeto(c, (g) => gota(g, xMov, yGota, 96, {
      aplasta: 0.08 * Math.sin(t * 14),
      tiembla: t < FIN - 0.24 ? 0.35 : 0.08,
      t,
      calorBase: 0.9,
    }));

    // ---- ABAJO: PISTA CON CHORROS DE AIRE Y DISCO DESLIZANDO ----
    const opDisco = p.llega(p.rango(t, F9.en("roce") - 0.15, PATINA + 0.15));
    if (opDisco > 0.01) {
      pistaAire(c, 110, 970, Y_PISTA, t, { opacidad: opDisco });
      const flotaDisco = Y_PISTA - 38 - 4 * Math.sin(t * 10);
      discoAire(c, xMov, flotaDisco, 195, 58, { opacidad: opDisco });
      const opFlecha = p.visible(t, DISCO, T_AIRE + 0.25, 0.12);
      if (opFlecha > 0.01) {
        e.flecha(c, xMov - 170, flotaDisco - 12, xMov - 95, flotaDisco - 12, { u: 1, papel: "invisible", grosor: 9, opacidad: opFlecha });
      }
    }
  });
}
