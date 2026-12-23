// «It fades with distance, so one step bridges two voltages and can stop your heart.»
// Vista 3/4 elevada sobre los anillos: Teo da una zancada entre dos anillos de distinto voltaje, un rayo cruza sus pies y el corazón se detiene.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  AMARILLO_ELEC,
  asfaltoAereo,
  anillos,
  coche,
  arco,
  chispas,
  corazonPulso,
  sombra,
  lluviaEncima,
} from "../comun.js";

export const empieza = "it@8";
const F = voz.frase(8);
export const DESVANECE = F.en("fades");
export const PASO = F.en("step");
export const PUENTE = F.en("bridges");
export const DOS = F.en("two");
export const PARA = F.en("stop");
export const CORAZON = F.en("heart");

export function pinta(c, t) {
  const zancada = p.entre(t, F.en("one") - 0.1, PASO + 0.25, 0, 1, p.llega);
  const rayoU = p.entre(t, PUENTE - 0.08, PUENTE + 0.2, 0, 1, p.llega);
  const paro = p.entre(t, PARA - 0.06, CORAZON + 0.16, 0, 1, p.llega);
  const sacude = p.latido(t, CORAZON + 0.02, 0.14);

  const camX = 530 + 16 * sacude * Math.sin(t * 88);
  const camY = 1005 + 10 * sacude * Math.cos(t * 74);
  const zoom = p.recorrido([
    [28.25, 1.02],
    [PASO, 1.05],
    [CORAZON + 0.2, 1.09],
    [32.72, 1.09],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    asfaltoAereo(c, t, { conBordes: false, modo34: true, yLinea: 1085 });

    // Anillos concéntricos en perspectiva clara: banda roja-naranja izq → amarilla clara der
    anillos(c, 120, 1265, 655, t, {
      fuerza: 1,
      escalaY: 0.36,
      opacidad: 0.96,
      pulso: true,
    });

    // Morro del coche rojo energizado en el borde izquierdo
    coche(c, -35, 1272, 500, {
      t,
      mira: 1,
      carga: 0.95,
      faros: 0.55,
      cabinaAlta: 1.15,
    });

    // Teo avanza un paso desde x 390 hasta x 435 para apoyar cada pie en un color distinto
    const tx = p.mezcla(390, 435, zancada);
    const pieY = 1280;
    const pieIzqX = tx - 52;
    const pieDerX = tx + 58 * zancada + 14 * (1 - zancada);
    const tiembla = rayoU > 0.1 ? 6 * rayoU * Math.sin(t * 70) : 0;

    if (t >= PASO - 0.1) {
      const uMarcas = p.rango(t, PASO - 0.1, PASO + 0.2);
      c.save();
      c.globalAlpha = 0.92 * uMarcas;
      c.strokeStyle = "#ffffff";
      c.lineWidth = 7;
      p.ovalo(c, pieIzqX, pieY, 46, 17);
      c.stroke();
      p.ovalo(c, pieDerX, pieY, 46, 17);
      c.stroke();
      c.restore();
    }

    sombra(c, tx, pieY + 8, 145, 22, 0.32);

    p.persona(c, e, {
      x: tx + tiembla,
      suelo: pieY + 4,
      alto: 620,
      quien: TEO,
      pose: zancada > 0.08 ? ["quieto", "corre", Math.min(1, zancada * 0.92)] : "quieto",
      cara: rayoU > 0.15 ? "dolor" : t > PASO - 0.1 ? "susto" : "preocupado",
      mira: 1,
      miraY: 0.35,
      t: zancada > 0.4 && rayoU > 0.1 ? 0.18 + 0.02 * Math.sin(t * 14) : t * 0.9,
      sudor: rayoU > 0.1,
    });

    // Rayo amarillo saltando directamente entre las dos suelas
    if (rayoU > 0.05) {
      arco(c, pieIzqX, pieY - 6, pieDerX, pieY - 6, t, {
        color: AMARILLO_ELEC,
        grosor: 15,
        desv: 20,
        seg: 6,
        semilla: 53,
        opacidad: rayoU,
      });
      if (t >= F.en("and") - 0.1) {
        const sube = p.rango(t, F.en("and") - 0.1, PARA + 0.1);
        arco(c, tx + 8, pieY - 275, 725, 795, t + 0.1, {
          color: AMARILLO_ELEC,
          grosor: 9,
          desv: 20,
          seg: 7,
          semilla: 59,
          opacidad: 0.78 * sube * (1 - 0.55 * paro),
        });
      }
      chispas(c, pieIzqX, pieY - 8, t, { n: 7, radio: 72, fuerza: 0.82 * rayoU, semilla: 61 });
      chispas(c, pieDerX, pieY - 8, t, { n: 7, radio: 72, fuerza: 0.82 * rayoU, semilla: 67 });
    }

    lluviaEncima(c, t, { fuerza: 0.62, opacidad: 0.24 });
  });

  const hEntra = p.rebota(p.rango(t, PUENTE - 0.1, PUENTE + 0.22));
  if (hEntra > 0.02) {
    corazonPulso(c, 775, 760, 200, { parado: paro, t, escala: hEntra });
  }

  if (t >= DESVANECE + 0.15) {
    const s = p.rebota(p.rango(t, DESVANECE + 0.15, DESVANECE + 0.42));
    c.save();
    c.translate(325, 1388);
    c.scale(s, s);
    e.cifra(c, 0, 0, "HIGH", { tam: 54, papel: "secundario" });
    c.restore();
    c.save();
    c.translate(610, 1388);
    c.scale(s, s);
    e.cifra(c, 0, 0, "LOW", { tam: 54, papel: "acento" });
    c.restore();
  }
}
