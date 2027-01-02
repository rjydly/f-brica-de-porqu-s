// «Over the guardrail, call from there, and stay at least 40 feet away.»
// Desde la hierba: Iris y Nora cruzan la barrera de protección hacia delante, Nora llama por teléfono
// y una cinta métrica amarilla se desenrolla hasta el coche marcando 40 FEET.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  HIERBA,
  IRIS,
  NORA,
  barrera,
  cintaMetrica,
  coche,
  escenaHierba,
  hazardsPulso,
  hierbaDelante,
  relojEsquina,
  sombra,
  telefonoMano,
} from "../comun.js";

export const empieza = "over@10";

const F = voz.frase(10);
export const SALTA_IRIS = 27.12;
export const SALTA_NORA = 27.24;
export const LLAMA = F.en("call");
export const CINTA = F.en("stay");
export const PIES = F.en("40");

const CAR_X = 785;
const CAR_W = 395;

// Recorrido suave para cruzar la barrera: (tras la barrera) -> (salto sobre el riel) -> (hierba en primer plano).
function estadoCruce(t, t0, tSalto, tFin, x0, xSalto, xFin, sueloFin, altoIni, altoFin) {
  const u1 = p.rango(t, t0, tSalto - 0.16);
  const u2 = p.rango(t, tSalto - 0.16, tSalto + 0.18);
  const u3 = p.rango(t, tSalto + 0.18, tFin);
  if (t < tSalto - 0.16) {
    return {
      x: p.mezcla(x0, xSalto, p.suaviza(u1)),
      suelo: 1068,
      alto: p.mezcla(altoIni, altoIni + 35, u1),
      delante: false,
      pose: "camina",
    };
  }
  if (t < tSalto + 0.18) {
    const hop = Math.sin(Math.PI * u2);
    return {
      x: p.mezcla(xSalto, p.mezcla(xSalto, xFin, 0.5), u2),
      suelo: p.mezcla(1068, 1245, u2) - 96 * hop,
      alto: p.mezcla(altoIni + 35, altoIni + 95, u2),
      delante: u2 >= 0.48,
      pose: "salta",
    };
  }
  return {
    x: p.mezcla(p.mezcla(xSalto, xFin, 0.5), xFin, p.llega(u3)),
    suelo: p.mezcla(1245, sueloFin, p.llega(u3)),
    alto: p.mezcla(altoIni + 95, altoFin, p.llega(u3)),
    delante: true,
    pose: u3 < 0.96 ? "camina" : "quieto",
  };
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);

  const iris = estadoCruce(t, 26.61, SALTA_IRIS, 27.83, 695, 495, 165, 1435, 470, 595);
  const nora = estadoCruce(t, 26.68, SALTA_NORA, 27.91, 745, 575, 415, 1525, 490, 690);

  // Teléfono a la oreja derecha de Nora desde «call».
  const uCall = p.suaviza(p.rango(t, LLAMA - 0.12, LLAMA + 0.22));
  const cintaU = p.llega(p.rango(t, CINTA - 0.08, PIES + 0.42));

  const zoom = p.recorrido([
    [F.desde - 0.04, 1.07],
    [SALTA_NORA + 0.35, 1.0],
    [PIES + 0.3, 0.97],
    [29.82, 0.97],
  ])(t);
  const camY = p.recorrido([
    [F.desde - 0.04, 1065],
    [SALTA_NORA + 0.35, 1110],
    [PIES + 0.3, 1125],
    [29.82, 1125],
  ])(t);

  const pintaIris = (g) => {
    if (iris.delante) sombra(g, iris.x, iris.suelo + 4, iris.alto * 0.18, 22, 0.3);
    const poseI = iris.pose === "quieto" ? "tiembla" : iris.pose;
    e.objeto(g, (h) =>
      p.persona(h, e, {
        x: iris.x,
        suelo: iris.suelo,
        alto: iris.alto,
        quien: IRIS,
        pose: poseI,
        cara: iris.delante ? "preocupado" : "susto",
        mira: iris.pose === "quieto" ? 0.55 : -1,
        t,
      })
    );
  };

  const pintaNora = (g) => {
    if (nora.delante) sombra(g, nora.x, nora.suelo + 4, nora.alto * 0.18, 24, 0.32);
    const shD = [nora.x + 0.1 * nora.alto, nora.suelo - 0.51 * nora.alto];
    const oreja = [nora.x + 0.175 * nora.alto, nora.suelo - 0.675 * nora.alto];
    const manoD = [
      p.mezcla(shD[0] + 0.06 * nora.alto, oreja[0], uCall),
      p.mezcla(shD[1] + 0.14 * nora.alto, oreja[1], uCall),
    ];
    e.objeto(g, (h) =>
      p.persona(h, e, {
        x: nora.x,
        suelo: nora.suelo,
        alto: nora.alto,
        quien: NORA,
        pose: nora.pose,
        cara: t < LLAMA ? "preocupado" : "listo",
        mira: nora.pose === "quieto" ? 0.45 : -1,
        habla: t > LLAMA + 0.1,
        t,
        ...(uCall > 0.03
          ? {
              manoD,
              delante: (k, r) => telefonoMano(k, r.manoD[0] - 2, r.manoD[1] - 8, 92, { giro: 0.2 }),
            }
          : {}),
      })
    );
  };

  p.pantalla(c, { x: 540, y: camY, zoom }, () => {
    // 1. Autopista nocturna al fondo + arcén (sin barrera ni hierba aún).
    escenaHierba(c, t, {
      conBarrera: false,
      conHierba: false,
      farosFondo: true,
      luzRoja: emerg * 0.85,
      luzRojaX: CAR_X + 165,
    });

    // 2. El coche rojo de Nora parado con las luces de emergencia.
    e.objeto(c, (g) => {
      coche(g, CAR_X, HIERBA.sueloCoche, CAR_W, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        dir: -1,
        faros: 0,
        emergencias: emerg,
      });
    });

    // 3. Quienes aún están detrás de la barrera.
    if (!iris.delante) pintaIris(c);
    if (!nora.delante) pintaNora(c);

    // 4. Barrera metálica y hierba verde en primer plano.
    barrera(c, HIERBA.barreraY, { escala: 0.9 });
    hierbaDelante(c, t, { y: HIERBA.hierbaY, luzRoja: emerg * 0.82, luzRojaX: CAR_X + 150 });

    // 5. Cinta métrica amarilla desenrollándose desde la zona de Nora hasta el coche.
    if (cintaU > 0.01) {
      cintaMetrica(c, 520, 1385, 765, 1055, cintaU, { ancho: 42 });
    }

    // 6. Quienes ya cruzaron a la hierba segura.
    if (iris.delante) pintaIris(c);
    if (nora.delante) pintaNora(c);

    // Ondas suaves de llamada cuando Nora habla por el móvil.
    if (t > LLAMA + 0.14) {
      e.ondas(c, nora.x + 165, nora.suelo - nora.alto * 0.72, t, {
        n: 3,
        r0: 26,
        paso: 32,
        ang: -0.5,
        abre: 1.15,
        papel: "claro",
        grosor: 9,
      });
    }

    // Cifra «40 FEET» junto a la cinta métrica (fuera de las caras y del coche).
    if (t >= PIES - 0.04) {
      const s = p.rebota(p.rango(t, PIES - 0.04, PIES + 0.24));
      c.save();
      c.translate(715, 1295);
      c.scale(Math.max(0.01, s), Math.max(0.01, s));
      e.cifra(c, 0, 0, "40 FEET", { tam: 86, papel: "acento" });
      c.restore();
    }
  });

  // Reloj de esquina en 2:00 a la derecha, libre del coche, las personas y los subtítulos.
  relojEsquina(c, t, {
    x: 895,
    y: 625,
    r: 80,
    texto: "2:00",
    modo: "hora",
  });
}
