// «Así que el calor le crea un escudo de vapor que la protege y la hace bailar.»
// Primer plano de la gota sobre la sartén al rojo vivo: el calor hace crecer el escudo curvo luminoso que hace
// rebotar dos oleadas de flechas de calor y lanza a la gota a bailar alegremente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, sarten } from "../comun.js";

export const empieza = "asi@11";

const F11 = voz.frase(11);
const T_CALOR = F11.en("calor");
export const ESCUDO = F11.en("escudo");
export const PROTEGE = F11.en("protege");
const T_HACE = F11.en("hace");
const T_BAILAR = F11.en("bailar");
const FIN = voz.frase(12).desde - 0.03;

export const BOTES = [PROTEGE + 0.18, T_HACE - 0.02, T_BAILAR + 0.14];

const SUELO = 1280;

const camara = (t) => ({
  x: 540,
  y: p.recorrido([
    [F11.desde - 0.03, 1110],
    [ESCUDO, 1135],
    [PROTEGE, 1130],
    [FIN - 0.25, 1125],
  ])(t),
  zoom: p.recorrido([
    [F11.desde - 0.03, 1.02],
    [ESCUDO, 1.18],
    [PROTEGE, 1.15],
    [T_BAILAR, 1.12],
    [FIN - 0.25, 1.12],
  ])(t),
});

function flechasEscudo(c, gx, t, t0, tChoque, tFin, op) {
  if (op <= 0.01 || t < t0 || t > tFin) return;
  const rebote = p.suaviza(p.rango(t, tChoque, tChoque + 0.42));
  const fade = 1 - p.rango(t, tFin - 0.2, tFin);
  for (let i = -1; i <= 1; i++) {
    const fx = gx + i * 74;
    if (rebote < 0.4) {
      e.flecha(c, fx, SUELO - 6, fx, SUELO - 58, {
        u: p.rango(t, t0, tChoque) * (1 - rebote * 0.8),
        papel: "acento",
        grosor: 13,
        opacidad: op * fade * (1 - rebote * 1.9),
      });
    }
    if (rebote > 0.04) {
      e.flecha(c, fx, SUELO - 58, fx + i * 42 * rebote, SUELO - 58 + 100 * p.llega(rebote), {
        u: Math.min(1, rebote * 1.65),
        papel: "acento",
        grosor: 13,
        opacidad: op * fade,
      });
    }
  }
}

export function pinta(c, t) {
  e.fondo(c, { disco: [540, 1070, 470] });

  p.pantalla(c, camara(t), () => {
    sarten(c, SUELO, t, { x0: -60, x1: 1140, mango: "der", calor: 1, fuego: 1.28 });

    const escudo = p.llega(p.rango(t, T_CALOR - 0.1, ESCUDO + 0.3));
    const pulsoEscudo = 1 + 0.16 * p.latido(t, ESCUDO + 0.15, 0.25) + 0.06 * Math.sin(t * 7);

    const gx = p.recorrido([
      [F11.desde - 0.03, 540],
      [PROTEGE, 540],
      [BOTES[0] + 0.24, 430],
      [BOTES[1] + 0.22, 650],
      [BOTES[2] + 0.22, 540],
      [FIN - 0.25, 540],
    ])(t);

    let yGota = SUELO - 190;
    let aplasta = 0.06 * Math.sin(t * 8);
    let rot = 0;

    for (let i = 0; i < BOTES.length; i++) {
      const tb = BOTES[i];
      const dur = 0.48;
      const u = p.rango(t, tb, tb + dur);
      if (u > 0 && u < 1) {
        const arco = 4 * u * (1 - u);
        yGota -= (i === 0 ? 110 : 145) * arco;
        aplasta -= 0.15 * arco;
        rot = (i % 2 === 0 ? -0.14 : 0.14) * arco;
      }
      aplasta += 0.26 * p.latido(t, tb + 0.02, 0.07);
      aplasta += 0.22 * p.latido(t, tb + dur, 0.07);
    }

    cojinVapor(c, gx, SUELO - 74, 240 * pulsoEscudo, 58 * (0.65 + 0.35 * escudo) * pulsoEscudo, t, {
      escudo: 0.45 + 0.55 * escudo,
      opacidad: 0.98,
    });

    // dos oleadas de flechas rebotando en el escudo
    flechasEscudo(c, gx, t, T_CALOR + 0.2, ESCUDO + 0.12, PROTEGE + 0.2, 0.95);
    flechasEscudo(c, gx, t, ESCUDO + 0.25, PROTEGE + 0.02, T_BAILAR, 0.95);

    for (const tb of BOTES) {
      const u = (t - tb) / 0.48;
      if (u <= 0 || u >= 1) continue;
      bolitaVapor(c, gx - 82 - 115 * u, SUELO - 76 - 55 * Math.sin(Math.PI * u), 15 * (1 - u * 0.45), 1 - u * u);
      bolitaVapor(c, gx + 82 + 115 * u, SUELO - 76 - 55 * Math.sin(Math.PI * u), 15 * (1 - u * 0.45), 1 - u * u);
    }

    e.objeto(c, (g) => gota(g, gx, yGota, 122, {
      aplasta,
      rot,
      tiembla: t < FIN - 0.25 ? 0.42 : 0.08,
      t,
      calorBase: 0.9,
    }));
  });
}
