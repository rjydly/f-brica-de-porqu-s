// «Sorry to the guy who stepped on you. Two dollars.»
// Vagón lleno: Samir pisa el pie de Nora, se encoge de hombros y se va;
// pero es Nora quien dice «sorry!» y su contador sube a $2.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  METRO_SUELO,
  NORA,
  SAMIR,
  barraMetro,
  burbujaSorry,
  contador,
  moneda,
  sombra,
  vagonMetro,
} from "../comun.js";

export const empieza = "sorry@3";
const F = voz.frase(3);
export const SORRY = F.en("sorry");
export const PISADA = F.en("stepped");
export const DOLOR = F.en("you");
export const MONEDA = F.en("two");

const NORA_X = 355, NORA_SUELO = METRO_SUELO + 10, NORA_ALTO = 820;
const CONT_X = NORA_X, CONT_Y = 665, CONT_W = 315;
const SLOT_Y = CONT_Y - CONT_W * 0.56 * 0.5 - CONT_W * 0.56 * 0.18 * 0.72;

export function pinta(c, t) {
  const golpe = p.latido(t, PISADA + 0.02, 0.11);
  const paso = p.rango(t, PISADA, PISADA + 0.35);

  // Recorrido de Samir: entra por la derecha, pisa el pie de Nora en «stepped»,
  // se encoge de hombros y se marcha por la derecha dejando a Nora bien visible.
  const samX = p.recorrido([
    [F.desde - 0.05, 835],
    [PISADA, 555],
    [DOLOR + 0.1, 555],
    [6.82, 1210],
  ])(t);
  const samMira = t < DOLOR + 0.06 ? -1 : p.entre(t, DOLOR + 0.06, DOLOR + 0.2, -1, 1);
  const uShrugIn = p.suaviza(p.rango(t, PISADA + 0.02, PISADA + 0.28));
  const uShrugOut = p.suaviza(p.rango(t, DOLOR + 0.04, DOLOR + 0.26));
  const samPose = t < PISADA + 0.28
    ? ["camina", "arriba", 0.42 * uShrugIn]
    : t < DOLOR + 0.26
      ? ["arriba", "camina", uShrugOut]
      : "camina";

  // Nora: pequeña sacudida hacia la izquierda en la pisada, cara de dolor en «you» y alivio en «Two».
  const nx = NORA_X - 24 * p.latido(t, PISADA + 0.08, 0.25);
  const noraCara = t < PISADA - 0.04
    ? "preocupado"
    : t < MONEDA + 0.08
      ? "dolor"
      : "duda";
  const uDolor = p.suaviza(p.rango(t, PISADA - 0.02, PISADA + 0.25));
  const uCalma = p.suaviza(p.rango(t, MONEDA - 0.02, MONEDA + 0.28));
  const noraPose = t < MONEDA - 0.02
    ? ["quieto", "tiembla", uDolor]
    : ["tiembla", "quieto", uCalma];

  // Moneda y subida de $1 → $2.
  const caeU = p.rango(t, MONEDA - 0.24, MONEDA);
  const pulso = p.latido(t, MONEDA + 0.03, 0.15);
  const reboteC = p.latido(t, MONEDA + 0.02, 0.08);
  const sube = t >= MONEDA;

  p.pantalla(c, {
    x: 540 + golpe * 15 * Math.sin(t * 85),
    y: 960 + golpe * 11 * Math.cos(t * 70),
    zoom: 1.0,
  }, () => {
    vagonMetro(c, t, { velocidad: 1.15, sacude: 0.45 });

    // Pasajeros de fondo mirando (reaccionan en la pisada).
    p.multitud(c, e, {
      x0: 55,
      x1: 1025,
      suelo: 1505,
      alto: 540,
      n: 6,
      filas: 1,
      pose: ["quieto", "piensa", "jarras"],
      cara: t < PISADA + 0.08 ? ["normal", "dormido", "duda"] : ["susto", "duda"],
      mira: t < PISADA + 0.08 ? 0 : -0.35,
      t,
      semilla: 42,
      hueco: [NORA_X, 160],
    });

    // Barras plateadas del vagón.
    barraMetro(c, 125, 495, 1525);
    barraMetro(c, 925, 495, 1525);

    // Sombras de contacto.
    sombra(c, nx, NORA_SUELO + 6, 165);
    if (samX < 1180) sombra(c, samX, METRO_SUELO + 30, 195);

    // Nora.
    e.objeto(c, (c) => p.persona(c, e, {
      x: nx,
      suelo: NORA_SUELO,
      alto: NORA_ALTO,
      quien: NORA,
      pose: noraPose,
      cara: noraCara,
      mira: sube ? 0.25 : 0.75,
      miraY: sube ? -0.78 : t > PISADA && t < MONEDA ? 0.55 : 0.1,
      t,
      habla: t >= SORRY && t < SORRY + 0.42,
      sudor: t > PISADA - 0.02 && t < MONEDA + 0.18,
    }));

    // Samir (más grande, en primer término).
    if (samX < 1190) {
      e.objeto(c, (c) => p.persona(c, e, {
        x: samX,
        suelo: METRO_SUELO + 25,
        alto: 980,
        quien: SAMIR,
        pose: samPose,
        cara: t < PISADA ? "normal" : t < DOLOR + 0.1 ? "duda" : "contento",
        mira: samMira,
        t,
        ritmo: 1.45,
      }));
    }

    // Estrella cómica de impacto y polvito en el pie en «stepped».
    if (paso > 0 && paso < 1) {
      const f = p.llega(paso);
      const op = 1 - p.rango(paso, 0.35, 1);
      c.save();
      c.globalAlpha *= op;
      c.translate(442, 1618);
      e.pieza(c, (q) => p.estrella(q, 0, 0, 7, 36 + 58 * f, 16 + 22 * f, t * 2), "acento", { plano: true, grosor: 6 });
      for (let i = 0; i < 6; i++) {
        const a = Math.PI + (i / 5) * Math.PI;
        const d = 28 + 85 * f;
        e.pieza(c, (q) => p.circulo(q, Math.cos(a) * d, Math.sin(a) * d * 0.45, 14 * (1 - f * 0.5)), "claro", { plano: true, sinBorde: true });
      }
      c.restore();
    }

    // Burbuja "sorry!" de Nora a la izquierda (siempre despejada de Samir y del contador).
    if (t >= SORRY - 0.02 && t < MONEDA + 0.15) {
      const kB = p.rebota(p.rango(t, SORRY - 0.02, SORRY + 0.2));
      const opB = p.visible(t, SORRY - 0.02, MONEDA + 0.12, 0.14);
      burbujaSorry(c, 168, 860 - 10 * p.rango(t, SORRY, MONEDA), "sorry!", {
        lado: 1,
        tam: 40,
        k: kB,
        opacidad: opB,
      });
    }

    // Ondas verdes al pasar a $2.
    if (t >= MONEDA && t < MONEDA + 0.55) {
      e.ondas(c, CONT_X, CONT_Y, t - MONEDA, {
        n: 2, r0: 150, paso: 56, ang: 0, abre: Math.PI * 2, grosor: 10, papel: "bien", velocidad: 1.5,
      });
    }

    // Moneda cayendo hacia la ranura.
    if (caeU > 0 && caeU < 1) {
      const my = p.entre(t, MONEDA - 0.24, MONEDA, 240, SLOT_Y + 26, p.parte);
      e.trazo(c, (q) => { q.beginPath(); q.moveTo(CONT_X, my - 95); q.lineTo(CONT_X, my - 20); }, {
        papel: "acento", grosor: 8, opacidad: 0.55 * caeU,
      });
      moneda(c, CONT_X, my, 30, { escalaX: 0.35 + 0.65 * Math.abs(Math.cos(t * 14)) });
    }

    // Contador encima de Nora: $1 → $2.
    contador(c, CONT_X, CONT_Y + 11 * reboteC, CONT_W * (1 + 0.08 * pulso), sube ? "$2" : "$1", {
      encendido: 1,
      pulso,
      t,
    });
  });
}
