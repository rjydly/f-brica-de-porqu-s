// «That forgotten person is someone you love, so yell stop before they become the second victim.»
// Nora corre a todo color hacia el coche cargado; Teo golpea el cristal sin tocar metal gritando STOP y ella frena justo antes del anillo luminoso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  NORA,
  AZUL_ELEC,
  carreteraTormenta,
  lluviaEncima,
  poste,
  cable,
  coche,
  anillos,
  sombra,
} from "../comun.js";

export const empieza = "that@12";
const F = voz.frase(12);
export const AMAS = F.en("love");
export const GRITA = F.en("yell");
export const PARA = F.en("stop");
export const VICTIMA = F.en("victim");

export function pinta(c, t) {
  // Nora corre hacia el coche y frena en seco en x 720 (justo fuera del anillo amarillo que termina en x 630)
  const correU = p.entre(t, 44.29, PARA + 0.08, 0, 1, p.llega);
  const frenaU = p.rango(t, PARA, PARA + 0.34);
  const nx = p.mezcla(935, 720, correU);
  const ny = 1405;

  const gritaU = p.rango(t, GRITA - 0.12, PARA + 0.18);
  const alivioU = p.rango(t, PARA + 0.85, VICTIMA + 0.2);

  const zoom = p.recorrido([
    [44.29, 0.96],
    [GRITA, 0.98],
    [PARA + 0.3, 1.0],
    [48.8, 1.0],
  ])(t);

  p.pantalla(c, { x: 540, y: 1005, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1060,
      viento: 0.78,
      flash: 0.32 * p.latido(t, PARA + 0.04, 0.18),
      flashX: 430,
      flashColor: AZUL_ELEC,
      desplaza: -40,
      farolaX: 930,
    });

    // Anillos luminosos alrededor del coche (borde exterior en x = 280 + 350 = 630)
    anillos(c, 280, 1405, 350, t, {
      fuerza: 1,
      escalaY: 0.27,
      opacidad: 0.90,
      pulso: true,
    });

    const pMeta = poste(c, 68, 1345, 625, {
      roto: 0.86,
      lado: 1,
      t,
      vivo: 0.88,
      conTransformador: false,
    });

    const golpeaCristal = p.latido(t, GRITA + 0.04, 0.12);
    const cMeta = coche(c, 280, 1392, 495, {
      t,
      mira: 1,
      carga: 0.92,
      faros: 0.85,
      frenos: 0.5,
      cabinaAlta: 1.30,
      dentro: (g, m) => {
        const manoVidrio = [
          m.copilotoX + 34 + 6 * golpeaCristal,
          m.ventTop + 72,
        ];
        p.persona(g, e, {
          x: m.copilotoX - 10,
          suelo: m.ventBot + 138,
          alto: 240,
          quien: TEO,
          pose: gritaU > 0.1 ? "saluda" : "quieto",
          cara: t < GRITA - 0.1 ? "susto" : "grito",
          mira: 1,
          t,
          habla: t >= GRITA - 0.05,
          manoD: gritaU > 0.1 ? manoVidrio : undefined,
        });
        if (golpeaCristal > 0.1) {
          g.strokeStyle = "#ffffff";
          g.lineWidth = 4;
          p.circulo(g, manoVidrio[0], manoVidrio[1], 18 + 24 * (1 - golpeaCristal));
          g.stroke();
        }
      },
    });

    cable(c, pMeta.puntaX, pMeta.puntaY, cMeta.techo[0], cMeta.techo[1], {
      comba: 74,
      grosor: 14,
      vivo: 0.9,
      t,
      cola: [cMeta.techo[0] + 190, 1385],
      chispasEnFin: true,
    });

    if (frenaU > 0.05 && frenaU < 0.95) {
      c.save();
      c.fillStyle = "rgba(220,240,255,0.85)";
      for (let i = 0; i < 6; i++) {
        const u = frenaU;
        const sx = nx - 38 - i * 16 * u;
        const sy = ny - 8 - 44 * Math.sin(Math.PI * u) * (0.5 + (i % 3) * 0.25);
        p.circulo(c, sx, sy, Math.max(2, 9 * (1 - u)));
        c.fill();
      }
      c.restore();
    }

    sombra(c, nx, ny + 4, 135, 22, 0.34);

    const poseNora = t < PARA
      ? "corre"
      : ["corre", "arriba", frenaU];
    const caraNora = t < PARA
      ? "preocupado"
      : alivioU > 0.2
        ? "contento"
        : "susto";

    p.persona(c, e, {
      x: nx,
      suelo: ny,
      alto: 730,
      quien: NORA,
      pose: poseNora,
      cara: caraNora,
      mira: -1,
      miraY: alivioU > 0.3 ? 0.38 : 0.05,
      t,
      ritmo: 1.25,
      sudor: t > PARA && alivioU < 0.8,
    });

    lluviaEncima(c, t, { fuerza: 0.72, opacidad: 0.34 });
  });

  // «STOP!» bien separado encima del coche, sin tapar jamás la cara ni manos de Nora
  if (t >= GRITA - 0.05) {
    const s = p.rebota(p.rango(t, GRITA - 0.05, PARA + 0.14));
    const pulso = 1 + 0.05 * p.latido(t, PARA + 0.06, 0.18);
    c.save();
    c.translate(335, 725);
    c.scale(s * pulso, s * pulso);
    e.cifra(c, 0, 0, "STOP!", { tam: 98, papel: "secundario" });
    c.restore();

    e.ondas(c, 415, 920, t, {
      n: 3,
      r0: 36,
      paso: 38,
      ang: -0.18,
      abre: 0.85,
      papel: "claro",
      grosor: 10,
    });
  }
}
