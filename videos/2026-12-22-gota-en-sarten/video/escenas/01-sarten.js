// «¿Por qué una gota de agua baila en una sartén ardiendo sin evaporarse?»
// Fotograma 0: la sartén al rojo vista de lado con llamas vivas y una gota azul enorme cayendo hacia el metal.
// En «gota» golpea el colchón de vapor esponjoso por encima del borde, se aplasta y empieza a bailar dando saltos
// amplios y patinando de izquierda a derecha sin evaporarse. Reposa 0,25 s antes del corte.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, sarten } from "../comun.js";

export const empieza = 0;

const F1 = voz.frase(1);
const T_BAILA = F1.en("baila");
const T_SARTEN = F1.en("sarten");
const T_SIN = F1.en("sin");
const FIN = voz.frase(2).desde - 0.03;

export const GOLPE = 0.34;
export const BOTES = [0.94, 1.56, 2.22, 2.86];

const SUELO = 1310;
const GY_FLOTA = SUELO - 182;

const camara = (t) => ({
  x: p.recorrido([[0, 540], [T_BAILA, 540], [T_SARTEN, 525], [T_SIN, 540], [FIN - 0.25, 540]])(t),
  y: p.recorrido([[0, 1105], [GOLPE + 0.15, 1120], [T_SARTEN, 1130], [T_SIN, 1110], [FIN - 0.25, 1110]])(t),
  zoom: p.recorrido([[0, 1.22], [GOLPE + 0.2, 1.15], [T_SARTEN, 0.99], [T_SIN, 1.08], [FIN - 0.25, 1.08]])(t),
});

const CHISPAS = [
  { t: GOLPE, dir: -1, v: 360 }, { t: GOLPE, dir: 1, v: 380 },
  { t: BOTES[0], dir: -1, v: 260 }, { t: BOTES[0], dir: 1, v: 250 },
  { t: BOTES[1], dir: -1, v: 240 }, { t: BOTES[1], dir: 1, v: 260 },
  { t: BOTES[2], dir: -1, v: 230 }, { t: BOTES[2], dir: 1, v: 230 },
];

export function pinta(c, t) {
  e.fondo(c, { disco: [540, 1060, 470] });

  p.pantalla(c, camara(t), () => {
    sarten(c, SUELO, t, { x0: -60, x1: 1140, mango: "der", calor: 1, fuego: 1.25 });

    const gx = p.recorrido([
      [0, 540],
      [GOLPE + 0.18, 540],
      [BOTES[0] + 0.3, 285],
      [BOTES[1] + 0.32, 795],
      [BOTES[2] + 0.32, 355],
      [BOTES[3] + 0.3, 540],
      [FIN - 0.25, 540],
    ])(t);

    const cae = p.rango(t, 0, GOLPE);
    let yGota = p.mezcla(835, GY_FLOTA, cae * cae);
    let estira = (1 - cae) * 0.72;
    let aplasta = 0.44 * p.latido(t, GOLPE + 0.03, 0.09);

    for (let i = 0; i < BOTES.length; i++) {
      const tb = BOTES[i];
      const dur = 0.56;
      const u = p.rango(t, tb, tb + dur);
      if (u > 0 && u < 1) {
        const arco = 4 * u * (1 - u);
        yGota -= (i === 0 ? 220 : 175) * arco;
        aplasta -= 0.15 * arco;
      }
      aplasta += 0.32 * p.latido(t, tb + 0.02, 0.08);
      aplasta += 0.24 * p.latido(t, tb + dur, 0.08);
    }

    // colchón esponjoso continuo de vapor visible bajo la gota
    const saleVapor = p.llega(p.rango(t, GOLPE - 0.02, GOLPE + 0.15));
    if (saleVapor > 0.01) {
      const ancho = 190 * saleVapor * (1 - 0.08 * Math.max(0, (GY_FLOTA - yGota) / 200));
      cojinVapor(c, gx, SUELO - 68, ancho, 44 * saleVapor, t, { escudo: 0.48, opacidad: 0.97 });
    }

    if (t >= GOLPE && t < GOLPE + 0.36) {
      const f = p.rango(t, GOLPE, GOLPE + 0.36);
      e.objeto(c, (g) => {
        e.pieza(g, (q) => p.ovalo(q, gx, SUELO - 66, 85 + 185 * p.llega(f), 18 + 24 * (1 - f)), "#ffffff", { plano: true });
      }, { opacidad: 1 - f, sinSombra: true });
    }

    for (let i = 0; i < CHISPAS.length; i++) {
      const ch = CHISPAS[i];
      const u = (t - ch.t) / 0.55;
      if (u <= 0 || u >= 1) continue;
      const vx = gx + ch.dir * (65 + ch.v * p.llega(u));
      const vy = SUELO - 72 - 75 * Math.sin(Math.PI * u * 0.85);
      bolitaVapor(c, vx, vy, 12 + 16 * (1 - u), 1 - u * u);
    }

    e.objeto(c, (g) => gota(g, gx, yGota, 114, {
      estira,
      aplasta,
      tiembla: t > GOLPE && t < FIN - 0.25 ? 0.55 : 0.15,
      t,
      calorBase: t >= GOLPE ? 0.9 : 0.2,
    }));
  });
}
