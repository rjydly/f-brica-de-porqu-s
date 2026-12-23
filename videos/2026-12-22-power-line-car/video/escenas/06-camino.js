// «The metal car turns live, so touching the car and ground makes you the path.»
// Una silueta amarilla translúcida toca el coche cargado y el asfalto; un rayo amarillo la cruza mientras Teo sigue dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  AZUL_ELEC,
  AMARILLO_ELEC,
  carreteraTormenta,
  lluviaEncima,
  poste,
  cable,
  coche,
  personaSilueta,
  arco,
  chispas,
  sombra,
} from "../comun.js";

export const empieza = "the@6";
const F = voz.frase(6);
export const VIVO = F.en("live");
export const TOCA = F.en("touching");
export const TOCA_CAR = F.en("car");
export const SUELO_GOLPE = F.en("ground");
export const CAMINO = F.en("path");

export function pinta(c, t) {
  const carga = p.entre(t, 18.62, VIVO + 0.18, 0.25, 1, p.llega);
  const entraFantasma = p.entre(t, TOCA - 0.15, TOCA + 0.35, 0, 1, p.llega);
  const rayoU = p.entre(t, F.en("makes") - 0.08, CAMINO + 0.08, 0, 1, p.llega);
  const flash = Math.max(0.42 * p.latido(t, VIVO + 0.05, 0.22), 0.72 * p.latido(t, CAMINO + 0.04, 0.20));

  const camX = p.recorrido([
    [18.55, 515],
    [TOCA, 540],
    [CAMINO + 0.3, 555],
    [23.15, 555],
  ])(t);
  const zoom = p.recorrido([
    [18.55, 1.04],
    [TOCA, 1.0],
    [CAMINO + 0.3, 1.06],
    [23.15, 1.06],
  ])(t);

  p.pantalla(c, { x: camX, y: 1020, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1060,
      viento: 0.78,
      flash,
      flashX: 520,
      flashColor: rayoU > 0.2 ? AMARILLO_ELEC : AZUL_ELEC,
      desplaza: -90,
      farolaX: 930,
    });

    const pMeta = poste(c, 75, 1345, 625, {
      roto: 0.88,
      lado: 1,
      t,
      vivo: carga * 0.9,
      conTransformador: false,
    });

    // Coche rojo energizado a la izquierda; Teo real permanece seguro dentro
    const carX = 335;
    const carY = 1392;
    const cMeta = coche(c, carX, carY, 565, {
      t,
      mira: 1,
      faros: 0.9,
      frenos: 0.4,
      carga,
      cabinaAlta: 1.15,
      dentro: (g, m) => {
        p.persona(g, e, {
          x: m.copilotoX + 2,
          suelo: m.ventBot + 122,
          alto: 214,
          quien: TEO,
          pose: "quieto",
          cara: rayoU > 0.1 ? "susto" : "preocupado",
          mira: 1,
          t,
        });
      },
    });

    cable(c, pMeta.puntaX, pMeta.puntaY, cMeta.techo[0], cMeta.techo[1], {
      comba: 82,
      grosor: 15,
      vivo: carga,
      t,
      chispasEnFin: true,
    });

    // Silueta amarilla translúcida tocando el capó/chapa metálica y el asfalto mojado
    if (entraFantasma > 0.02) {
      const sacude = rayoU > 0.1 ? 8 * rayoU * Math.sin(t * 72) : 0;
      const fx = 695 + (1 - entraFantasma) * 80 + sacude;
      const fy = 1412;
      const manoCoche = [575, 1260];
      const pieSuelo = [fx + 35, fy - 4];

      sombra(c, fx, fy + 4, 130, 22, 0.28 * entraFantasma);

      personaSilueta(c, {
        x: fx,
        suelo: fy,
        alto: 715,
        quien: TEO,
        pose: rayoU > 0.1 ? ["empuja", "tiembla", rayoU * 0.4] : "quieto",
        cara: rayoU > 0.1 ? "dolor" : "duda",
        mira: -1,
        t,
        manoI: manoCoche,
      }, {
        color: AMARILLO_ELEC,
        fuerza: 0.72,
        opacidad: 0.76 * entraFantasma,
        brillo: true,
      });

      // Resalte en los dos puntos de contacto: coche y suelo
      if (t >= TOCA_CAR - 0.1) {
        chispas(c, manoCoche[0], manoCoche[1], t, {
          n: 10,
          radio: 115,
          fuerza: Math.max(0.45, rayoU),
          color: AMARILLO_ELEC,
          semilla: 3,
          arriba: false,
        });
      }
      if (t >= SUELO_GOLPE - 0.1) {
        c.save();
        c.strokeStyle = AMARILLO_ELEC;
        c.lineWidth = 8;
        c.globalAlpha = 0.88 * p.rango(t, SUELO_GOLPE - 0.1, SUELO_GOLPE + 0.15);
        p.ovalo(c, pieSuelo[0], pieSuelo[1], 76 + 14 * Math.sin(t * 18), 22);
        c.stroke();
        c.restore();
      }

      // Rayo gigante atravesando de la mano al pie: "makes you the path"
      if (rayoU > 0.04) {
        arco(c, manoCoche[0], manoCoche[1], fx - 6, fy - 335, t, {
          color: AMARILLO_ELEC,
          grosor: 16,
          desv: 26,
          seg: 6,
          semilla: 41,
          opacidad: rayoU,
        });
        arco(c, fx - 6, fy - 335, pieSuelo[0], pieSuelo[1], t + 0.12, {
          color: AMARILLO_ELEC,
          grosor: 18,
          desv: 32,
          seg: 7,
          semilla: 43,
          opacidad: rayoU,
        });
        chispas(c, pieSuelo[0], pieSuelo[1], t, {
          n: 12,
          radio: 155,
          fuerza: rayoU,
          color: AMARILLO_ELEC,
          semilla: 47,
        });
      }
    }

    lluviaEncima(c, t, { fuerza: 0.78, opacidad: 0.36 });
  });

  // Placa corta PATH en pantalla cuando dice "path"
  if (t > CAMINO - 0.12) {
    const s = p.rebota(p.rango(t, CAMINO - 0.12, CAMINO + 0.18));
    c.save();
    c.translate(715, 625);
    c.scale(s, s);
    e.cifra(c, 0, 0, "PATH", { tam: 96, papel: "acento" });
    c.restore();
  }
}
