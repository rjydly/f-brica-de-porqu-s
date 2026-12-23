// «A power line falls on your car.»
// Gancho: en el fotograma 0 el poste ya se está partiendo bajo la lluvia y el cable chispea cayendo hacia el coche rojo de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  AMARILLO_ELEC,
  AZUL_ELEC,
  carreteraTormenta,
  lluviaEncima,
  poste,
  cable,
  coche,
  chispas,
  arco,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const QUIEBRE = 0;
export const IMPACTO = F.en("falls");
export const GOLPE_COCHE = F.en("car");

export function pinta(c, t) {
  const rompe = p.entre(t, 0, IMPACTO + 0.12, 0.28, 0.94, p.llega);
  const impacto = p.rango(t, IMPACTO - 0.04, IMPACTO + 0.02);
  const golpazo = p.latido(t, IMPACTO + 0.04, 0.14);
  const flash = Math.max(0.28 * (1 - p.rango(t, 0, 0.35)), 0.92 * p.latido(t, IMPACTO + 0.03, 0.18));
  const bajaSusp = 12 * Math.sin(Math.PI * p.rango(t, IMPACTO, IMPACTO + 0.28)) * (1 - 0.3 * p.rango(t, IMPACTO, IMPACTO + 0.3));

  const camX = 540 + 24 * golpazo * Math.sin(t * 92);
  const camY = 1000 + 18 * golpazo * Math.cos(t * 78);
  const zoom = p.recorrido([
    [0, 1.07],
    [IMPACTO, 1.07],
    [IMPACTO + 0.38, 1.0],
    [1.75, 1.0],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1060,
      viento: 0.85,
      flash,
      flashX: 590,
      flashColor: AMARILLO_ELEC,
      farolaX: 905,
    });

    const pMeta = poste(c, 165, 1365, 700, {
      roto: rompe,
      lado: 1,
      t,
      vivo: 0.85,
    });

    chispas(c, 165, 1015, t, {
      n: 8,
      radio: 115,
      fuerza: 0.72 * (1 - 0.45 * p.rango(t, 0.9, 1.7)),
      semilla: 4,
    });

    const carX = 605 - 26 * p.entre(t, 0, IMPACTO, 1, 0, p.llega);
    const carY = 1392 + bajaSusp;
    const cargaAuto = p.entre(t, IMPACTO - 0.02, IMPACTO + 0.14, 0, 0.82)
      * (1 - 0.25 * p.rango(t, 1.45, 1.75));
    const cMeta = coche(c, carX, carY, 680, {
      t,
      mira: 1,
      frenos: 1,
      faros: 1,
      carga: cargaAuto,
      cabinaAlta: 1.15,
      dentro: (g, m) => {
        const sacude = 4 * golpazo * Math.sin(t * 70);
        p.persona(g, e, {
          x: m.copilotoX - 10 + sacude,
          suelo: m.ventBot + 148,
          alto: 258,
          quien: TEO,
          pose: t < IMPACTO ? "arriba" : ["arriba", "cabeza", p.rango(t, IMPACTO, IMPACTO + 0.2)],
          cara: t < IMPACTO ? "susto" : "grito",
          mira: 0.4,
          miraY: -0.35,
          t,
          sudor: true,
        });
      },
    });

    const caeU = p.rango(t, 0, IMPACTO);
    const tipX = p.mezcla(535, cMeta.techo[0] + 10, p.parte(caeU));
    const tipY = p.mezcla(725, cMeta.techo[1] - 4, p.parte(caeU));
    const colaU = p.entre(t, IMPACTO, IMPACTO + 0.42, 0, 1, p.llega);
    const cola = colaU > 0.04
      ? [
          p.mezcla(cMeta.techo[0] + 20, carX + 260, colaU),
          p.mezcla(cMeta.techo[1] + 20, 1388, p.parte(colaU)),
        ]
      : null;

    cable(c, pMeta.puntaX, pMeta.puntaY, tipX, tipY, {
      comba: p.mezcla(55, 118, caeU),
      grosor: 17,
      vivo: 0.95,
      t,
      cola,
      semilla: 2,
      chispasEnFin: false,
    });

    const fuerzaChispa = t < IMPACTO
      ? 0.92
      : p.entre(t, IMPACTO, 1.72, 1.25, 0.58, p.suaviza);
    chispas(c, tipX, tipY, t, {
      n: 18,
      radio: t < IMPACTO ? 170 : 250,
      fuerza: fuerzaChispa,
      color: AMARILLO_ELEC,
      semilla: 7,
      arriba: true,
    });

    if (cola && colaU > 0.85) {
      chispas(c, cola[0], cola[1], t, {
        n: 10,
        radio: 120,
        fuerza: 0.65 * (1 - 0.3 * p.rango(t, 1.45, 1.75)),
        semilla: 11,
      });
    }

    if (impacto > 0.1) {
      arco(c, cMeta.techo[0] + 10, cMeta.techo[1], cMeta.capo[0], cMeta.capo[1], t, {
        color: AZUL_ELEC,
        grosor: 11,
        desv: 26,
        seg: 7,
        semilla: 9,
        opacidad: 0.85 * (1 - 0.4 * p.rango(t, 1.45, 1.75)),
      });
    }

    lluviaEncima(c, t, { fuerza: 0.92, opacidad: 0.46 });
  });
}
