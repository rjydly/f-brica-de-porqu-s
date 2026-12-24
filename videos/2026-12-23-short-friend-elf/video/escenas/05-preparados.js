// «Step two, watch them wrap presents.»
// Suelo del salón frente a la chimenea: dos cajas vacías abiertas y un rollo gigante de papel brillante que se desenrolla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  TOBY,
  dispensadorCinta,
  placaPaso,
  regalo,
  rolloPapel,
  sombra,
  sueloSalon,
} from "../comun.js";

export const empieza = "step@5";
const F = voz.frase(5);
export const STEP2 = F.en("step");
export const CAJA_CAE = F.en("watch");
export const ROLLO = F.en("wrap");

export function pinta(c, t) {
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [ROLLO, 1.04],
    [F.hasta - 0.15, 1.07],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 1060],
    [ROLLO, 1085],
    [F.hasta - 0.15, 1095],
  ])(t);

  p.pantalla(c, { x: 540, y: camY, zoom }, () => {
    sueloSalon(c, t, { chimeneaX: 540 });

    // Bruno sentado a la izquierda y Toby sentado enfrente a la derecha
    sombra(c, 225, 1602, 130, 28, 0.24);
    sombra(c, 835, 1602, 105, 24, 0.24);

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 225,
        suelo: 1595,
        alto: 940,
        quien: BRUNO,
        pose: "sentado",
        cara: t < ROLLO ? "duda" : "normal",
        mira: 0.9,
        miraY: 0.4,
        t,
      })
    );
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 835,
        suelo: 1595,
        alto: 695,
        quien: TOBY,
        pose: "sentado",
        cara: "listo",
        mira: -0.9,
        miraY: 0.35,
        t,
      })
    );

    // Dos cajas abiertas vacías de cartón marrón en el centro
    const drop2 = p.entre(t, CAJA_CAE - 0.22, CAJA_CAE + 0.16, 1260, 1565, p.llega);
    const reb1 = 1 + 0.08 * p.latido(t, F.desde + 0.18, 0.08);
    sombra(c, 435, 1582, 92, 20, 0.22);
    sombra(c, 645, 1570, 82, 18, 0.22 * p.rango(t, CAJA_CAE - 0.22, CAJA_CAE + 0.1));

    e.objeto(c, (g) => {
      g.save();
      g.translate(645, drop2);
      regalo(g, 0, 0, 162, 134, { abierta: 1, ang: 0.05 });
      g.restore();
    });
    e.objeto(c, (g) => {
      g.save();
      g.translate(435, 1580);
      g.scale(reb1, 1 / reb1);
      regalo(g, 0, 0, 182, 146, { abierta: 1, ang: -0.05 });
      g.restore();
    });

    // Dispensador de cinta junto a Bruno (adelanto de la escena siguiente)
    sombra(c, 338, 1712, 48, 12, 0.22);
    e.objeto(c, (g) => dispensadorCinta(g, 338, 1682, 102, { ang: -0.15 }));

    // Rollo gigante de papel de regalo brillante desenrollándose en «wrap»
    const uRollo = p.entre(t, ROLLO - 0.18, F.hasta - 0.35, 0, 1, p.suaviza);
    const rx = p.entre(t, F.desde, ROLLO - 0.18, 520, 495, p.suaviza);
    sombra(c, rx + 70 * uRollo, 1742, 165 + 95 * uRollo, 26, 0.24);
    e.objeto(c, (g) => rolloPapel(g, rx, 1738, 285, { desenrolla: uRollo, color: "#e04848", patron: "#ffd84d", dir: 1 }));
  });

  // Placa STEP 2 fija arriba (fuera del zoom para respetar la franja de los subtítulos)
  placaPaso(c, 540, 608, 2, { scale: p.rebota(p.rango(t, STEP2, STEP2 + 0.26)) });
}
