// «Never step out, even if it looks dead.»
// Primer plano de la puerta del coche rojo real: Teo asoma, una gran equis roja lo frena y el cable queda inmóvil y muerto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  cabinaCerca,
  cable,
  chispas,
  equisRoja,
  lluviaEncima,
} from "../comun.js";

export const empieza = "never@2";
const F = voz.frase(2);
export const EQUIS = F.en("never");
export const STEP = F.en("step");
export const MUERTO = F.en("dead");

export function pinta(c, t) {
  const frena = p.entre(t, EQUIS + 0.04, EQUIS + 0.34, 0, 1, p.llega);
  const puerta = p.mezcla(0.75, 0.42, frena);
  const camX = p.recorrido([
    [1.97, 520],
    [3.15, 520],
    [3.9, 575],
    [4.92, 575],
  ])(t);
  const camY = p.recorrido([
    [1.97, 1020],
    [3.15, 1020],
    [3.9, 960],
    [4.92, 960],
  ])(t);
  const zoom = p.recorrido([
    [1.97, 0.96],
    [3.2, 0.96],
    [3.95, 0.92],
    [4.92, 0.92],
  ])(t);

  // El cable se apaga totalmente para que parezca inerte
  const chispaMuere = 1 - p.rango(t, 2.05, F.en("even") + 0.05);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    cabinaCerca(c, t, {
      modo: "puerta",
      puertaAbierta: puerta,
      carga: 0,
      lluvia: 0.72,
      dentro: (g) => {
        const px = p.mezcla(515, 420, frena);
        const py = p.mezcla(1465, 1448, frena);
        const retroceso = p.rango(t, EQUIS + 0.08, EQUIS + 0.36);
        const miraAlCable = p.rango(t, F.en("even"), F.en("looks"));
        p.persona(g, e, {
          x: px,
          suelo: py,
          alto: 710,
          quien: TEO,
          pose: ["camina", "tiembla", retroceso],
          cara: t < F.en("even") ? "susto" : "preocupado",
          mira: p.mezcla(1, 0.65, miraAlCable),
          miraY: p.mezcla(0.25, -0.62, miraAlCable),
          t,
          sudor: t > EQUIS,
        });
      },
      delante: (g) => {
        // Cable grueso negro posado sobre la curva del techo y cayendo muerto al asfalto
        cable(g, 385, 582, 745, 608, {
          comba: 16,
          grosor: 22,
          vivo: chispaMuere * 0.45,
          t,
          cola: [935, 1485],
          semilla: 5,
          chispasEnFin: false,
        });
        if (chispaMuere > 0.05) {
          chispas(g, 745, 608, t, {
            n: 7,
            radio: 115,
            fuerza: chispaMuere * 0.72,
            semilla: 12,
          });
        }
        g.save();
        g.fillStyle = "rgba(18,22,42,0.34)";
        p.ovalo(g, 935, 1485, 86, 18);
        g.fill();
        g.restore();
      },
    });

    lluviaEncima(c, t, { fuerza: 0.72, opacidad: 0.36 });
  });

  const entraX = p.rebota(p.rango(t, EQUIS, EQUIS + 0.24));
  const saleX = 1 - p.parte(p.rango(t, F.en("even") - 0.16, F.en("even") + 0.12));
  const escX = entraX * saleX;
  if (escX > 0.02) {
    equisRoja(c, 535, 1020, 445, { escala: escX });
  }
}
