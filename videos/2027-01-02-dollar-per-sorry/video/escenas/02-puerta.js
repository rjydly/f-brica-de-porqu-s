// «Sorry to the door you bumped into. One dollar.»
// Nora palmea la puerta con la que ha chocado y le pide perdón; la puerta abre ojazos perplejos
// y en «One» cae una moneda en la ranura y el contador sube de $0 a $1.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  NORA,
  PASILLO_SUELO,
  burbujaSorry,
  contador,
  moneda,
  pasillo,
  sombra,
} from "../comun.js";

export const empieza = "sorry@2";
const F = voz.frase(2);
export const CHOQUE = 2.74;
export const SORRY = F.en("sorry");
export const BUMP = F.en("bumped");
export const MONEDA = F.en("one");

const PUERTA_X = 805;
const NORA_SUELO = PASILLO_SUELO + 30;
const NORA_ALTO = 840;
const CONT_X = 435, CONT_Y = 680, CONT_W = 320;
const SLOT_Y = CONT_Y - CONT_W * 0.56 * 0.5 - CONT_W * 0.56 * 0.18 * 0.72;

export function pinta(c, t) {
  // Pequeño rebote inicial del choque y segunda sacudida en «bumped».
  const imp1 = p.latido(t, CHOQUE, 0.14);
  const imp2 = p.latido(t, BUMP + 0.02, 0.13);
  const impacto = Math.max(imp1, imp2 * 0.9);

  // La puerta abre sus ojos desorbitados justo tras el primer golpe y los agranda en «bumped».
  const caraPuerta = p.llega(p.rango(t, CHOQUE - 0.02, CHOQUE + 0.22)) * (0.86 + 0.14 * p.rango(t, BUMP - 0.05, BUMP + 0.15));

  // Nora se acerca y se inclina ligeramente hacia la puerta para acariciarla/palmarla.
  const retrocede = p.entre(t, 2.67, 3.05, 505, 460, p.llega);
  const inclina = p.recorrido([[2.67, 0.02], [SORRY + 0.25, 0.08], [BUMP + 0.15, 0.09], [MONEDA + 0.1, 0.03], [F.hasta, 0]])(t);
  const pat = t < MONEDA - 0.1 ? Math.sin((t - 2.67) * 13) * p.rango(t, 2.85, 3.0) : 0;

  // Moneda que cae a la ranura justo en «One».
  const caeU = p.rango(t, MONEDA - 0.24, MONEDA);
  const pulso = p.latido(t, MONEDA + 0.03, 0.15);
  const reboteC = p.latido(t, MONEDA + 0.02, 0.08);
  const sube = t >= MONEDA;

  p.pantalla(c, {
    x: 630 + impacto * 9 * Math.sin(t * 70),
    y: 955 + impacto * 5 * Math.cos(t * 60),
    zoom: 1.12,
  }, () => {
    pasillo(c, t, {
      luz: 0.95,
      conPuerta: true,
      puertaX: PUERTA_X,
      puertaW: 310,
      puertaH: 790,
      puertaOpts: { impacto, cara: caraPuerta, ladoPomo: -1 },
    });

    // Rayas cómicas de choque en el borde de la puerta.
    if (impacto > 0.12) {
      c.save();
      c.translate(650, 1085);
      for (let i = 0; i < 5; i++) {
        const a = Math.PI * 0.72 + i * 0.22;
        const r0 = 28 + 20 * (1 - impacto);
        const r1 = r0 + 48 * impacto;
        e.trazo(c, (q) => {
          q.beginPath();
          q.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
          q.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
        }, { papel: "acento", grosor: 9, opacidad: impacto });
      }
      c.restore();
    }

    // Nora palmeando la puerta con la mano derecha.
    sombra(c, retrocede, NORA_SUELO + 6, 165);
    const manoD = [688 + 12 * pat, 1088 - 10 * Math.abs(pat)];
    e.objeto(c, (c) => p.persona(c, e, {
      x: retrocede,
      suelo: NORA_SUELO,
      alto: NORA_ALTO,
      quien: NORA,
      pose: "quieto",
      cara: sube ? "contento" : t > BUMP - 0.1 ? "preocupado" : "duda",
      mira: sube ? 0.25 : 0.95,
      miraY: sube ? -0.75 : -0.1,
      giro: inclina,
      t,
      habla: t >= SORRY && t < SORRY + 0.45,
      manoD,
    }));

    // Burbuja blanca "sorry!" apuntando a Nora, en el hueco limpio entre Nora y la puerta.
    if (t >= SORRY - 0.02 && t < MONEDA + 0.45) {
      const kB = p.rebota(p.rango(t, SORRY - 0.02, SORRY + 0.2));
      const opB = p.visible(t, SORRY - 0.02, MONEDA + 0.42, 0.14);
      burbujaSorry(c, 650, 815 - 12 * p.rango(t, SORRY, MONEDA), "sorry!", {
        lado: -1,
        tam: 42,
        k: kB,
        opacidad: opB,
      });
    }

    // Ondas verdes cuando el contador sube a $1 (se extinguen antes del cambio).
    if (t >= MONEDA && t < MONEDA + 0.54) {
      e.ondas(c, CONT_X, CONT_Y, t - MONEDA, {
        n: 2, r0: 155, paso: 58, ang: 0, abre: Math.PI * 2, grosor: 10, papel: "bien", velocidad: 1.5,
      });
    }

    // Moneda cayendo hacia la ranura del contador.
    if (caeU > 0 && caeU < 1) {
      const my = p.entre(t, MONEDA - 0.24, MONEDA, 240, SLOT_Y + 26, p.parte);
      e.trazo(c, (q) => { q.beginPath(); q.moveTo(CONT_X, my - 95); q.lineTo(CONT_X, my - 20); }, {
        papel: "acento", grosor: 8, opacidad: 0.55 * caeU,
      });
      moneda(c, CONT_X, my, 30, { escalaX: 0.35 + 0.65 * Math.abs(Math.cos(t * 14)) });
    }

    // Contador encima de Nora: $0 → $1.
    contador(c, CONT_X, CONT_Y + 11 * reboteC, CONT_W * (1 + 0.08 * pulso), sube ? "$1" : "$0", {
      encendido: 1,
      pulso,
      t,
    });
  });
}
