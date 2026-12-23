// «Getting out feels smart, until you see the electricity.»
// Desde dentro del coche rojo: Teo asiente decidido y estira la mano hacia el pestillo, pero toda la carrocería arde en azul eléctrico.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  AZUL_ELEC,
  cabinaCerca,
  chispas,
  arco,
  lluviaEncima,
} from "../comun.js";

export const empieza = "getting@4";
const F = voz.frase(4);
export const SMART = F.en("smart");
export const VE = F.en("see");
export const ELECTRICIDAD = F.en("electricity");

export function pinta(c, t) {
  const estira = p.entre(t, 7.82, SMART + 0.55, 0, 1, p.suaviza);
  const carga = p.entre(t, VE - 0.05, ELECTRICIDAD + 0.18, 0, 1, p.llega);
  const retrocede = p.entre(t, ELECTRICIDAD - 0.08, ELECTRICIDAD + 0.25, 0, 1, p.llega);
  const golpazo = p.latido(t, ELECTRICIDAD + 0.04, 0.14);

  const camX = 540 + 18 * golpazo * Math.sin(t * 95);
  const camY = 1000 + 12 * golpazo * Math.cos(t * 82);

  p.pantalla(c, { x: camX, y: camY, zoom: 1.0 }, () => {
    cabinaCerca(c, t, {
      modo: "interior",
      carga,
      lluvia: 0.85,
      dentro: (g) => {
        // Asiente suavemente en «smart», luego se pega al respaldo en «electricity»
        const asiente = Math.sin(Math.PI * p.rango(t, SMART - 0.08, SMART + 0.34)) * 18;
        const px = 455 - 70 * retrocede;
        const py = 1625 + asiente;
        // Mano derecha se acerca al pestillo metálico [735, 1205] y retrocede de golpe al electrificarse
        const mx = retrocede > 0.02
          ? p.mezcla(722, 495, retrocede)
          : p.mezcla(560, 722, estira);
        const my = retrocede > 0.02
          ? p.mezcla(1200, 1110, retrocede)
          : p.mezcla(1175, 1200, estira);

        p.persona(g, e, {
          x: px,
          suelo: py,
          alto: 1020,
          quien: TEO,
          pose: retrocede > 0.15 ? ["empuja", "tiembla", retrocede] : "quieto",
          cara: t < SMART - 0.1 ? "preocupado" : t < VE - 0.05 ? "listo" : t < ELECTRICIDAD ? "susto" : "grito",
          mira: p.mezcla(1, 0.45, retrocede),
          miraY: p.mezcla(0.28, -0.1, retrocede),
          t,
          sudor: t > VE,
          manoD: [mx, my],
        });
      },
      delante: (g) => {
        // Primer chispazo de aviso justo antes del estallido azul
        if (t > VE - 0.18 && t < ELECTRICIDAD + 0.12) {
          chispas(g, 745, 1208, t, {
            n: 10,
            radio: 150,
            fuerza: p.rango(t, VE - 0.18, ELECTRICIDAD + 0.02),
            color: AZUL_ELEC,
            semilla: 17,
          });
        }
        // Arcos grandes cruzando la esquina del pestillo metálico y el marco
        if (carga > 0.12) {
          arco(g, 755, 1208, 930, 1085, t, {
            color: AZUL_ELEC,
            grosor: 11,
            desv: 24,
            seg: 7,
            semilla: 21,
            opacidad: carga,
          });
          chispas(g, 755, 1208, t, {
            n: 9,
            radio: 120,
            fuerza: 0.72 * carga,
            color: AZUL_ELEC,
            semilla: 29,
          });
        }
        // Cable vivo en la esquina del techo fuera del parabrisas
        arco(g, 420, 560, 745, 622, t + 0.25, {
          color: AZUL_ELEC,
          grosor: 13,
          desv: 22,
          seg: 6,
          semilla: 31,
          opacidad: Math.max(0.25, carga),
        });
      },
    });

    lluviaEncima(c, t, { fuerza: 0.78, opacidad: 0.28 });
  });
}
