// «Stay inside and call 911.»
// Interior del coche rojo: puerta cerrada, Teo aparta los codos de la chapa cargada y acerca un móvil grande mostrando 911.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  cabinaCerca,
  telefono911,
  lluviaEncima,
} from "../comun.js";

export const empieza = "stay@9";
const F = voz.frase(9);
export const QUEDATE = F.en("stay");
export const LLAMA = F.en("call");
export const N911 = F.en("911");

export function pinta(c, t) {
  const portazo = p.latido(t, 33.04, 0.09);
  const subeMovil = p.entre(t, 33.15, LLAMA + 0.1, 0, 1, p.llega);
  const pop911 = p.rebota(p.rango(t, N911 - 0.12, N911 + 0.16));

  const camX = 540 + 14 * portazo * Math.sin(t * 95);
  const camY = 1000 + 8 * portazo * Math.cos(t * 82);

  p.pantalla(c, { x: camX, y: camY, zoom: 1.0 }, () => {
    cabinaCerca(c, t, {
      modo: "interior",
      carga: 0.78, // recuerdo visual: el metal exterior sigue vivo
      lluvia: 0.78,
      dentro: (g) => {
        // Codos pegados al cuerpo lejos de la puerta; respira más tranquilo al llamar
        const respira = 7 * Math.sin(t * 4.5);
        const mx = p.mezcla(540, 625, subeMovil);
        const my = p.mezcla(1175, 1085, subeMovil);

        p.persona(g, e, {
          x: 415,
          suelo: 1625 + respira,
          alto: 1020,
          quien: TEO,
          pose: "quieto",
          cara: t < LLAMA ? "preocupado" : "listo",
          mira: p.mezcla(0.2, 0.75, subeMovil),
          miraY: 0.1,
          t,
          habla: t > LLAMA + 0.05,
          manoI: [295, 1145], // mano izquierda apartada del marco metálico
          manoD: [mx, my],
        });
      },
      delante: (g) => {
        // Teléfono inteligente grande y nítido mostrando 911
        if (subeMovil > 0.02) {
          const px = p.mezcla(660, 718, subeMovil);
          const py = p.mezcla(1190, 955, subeMovil);
          const esc = 0.8 + 0.2 * Math.max(0.1, pop911);
          g.save();
          g.translate(px, py);
          g.scale(esc, esc);
          telefono911(g, 0, 0, 210, {
            giro: -0.07,
            t,
            ondas: false,
            opacidad: subeMovil,
          });
          g.restore();

          if (t >= CALL_ONDA()) {
            e.ondas(g, px + 110, py - 115, t, {
              n: 3,
              r0: 26,
              paso: 34,
              ang: -0.55,
              abre: 1.35,
              papel: "claro",
              grosor: 11,
            });
          }
        }
      },
    });

    lluviaEncima(c, t, { fuerza: 0.74, opacidad: 0.26 });
  });
}

function CALL_ONDA() {
  return LLAMA - 0.05;
}
