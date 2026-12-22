// «La base de la gota se vuelve vapor al instante. Ese gas la levanta y evita que toque el metal. Como el vapor frena
// el calor, tarda mucho en secarse.»
// Zoom entre la base de la gota azul y el metal al rojo vivo, con dos oleadas claras de flechas de calor chocando y
// rebotando contra el colchón esponjoso mientras la gota flota y respira arriba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, llama } from "../comun.js";

export const empieza = "la@6";

const F6 = voz.frase(6), F7 = voz.frase(7), F8 = voz.frase(8);
export const ESTALLA_VAPOR = F6.en("vapor");
export const LEVANTA = F7.en("levanta");
const T_METAL = F7.en("metal");
export const FRENA = F8.en("frena");
const T_CALOR = F8.en("calor");
const T_SECARSE = F8.en("secarse");
const FIN = voz.frase(9).desde - 0.03;

const Y_METAL = 1350;

const camara = (t) => ({
  x: 540,
  y: p.recorrido([
    [F6.desde - 0.03, 1085],
    [ESTALLA_VAPOR, 1070],
    [LEVANTA, 1045],
    [T_METAL, 1035],
    [FIN - 0.25, 1035],
  ])(t),
  zoom: p.recorrido([
    [F6.desde - 0.03, 1.04],
    [ESTALLA_VAPOR + 0.3, 1.02],
    [LEVANTA, 0.96],
    [T_METAL, 0.94],
    [FIN - 0.25, 0.94],
  ])(t),
});

const BURBUJAS_BASE = Array.from({ length: 14 }, (_, i) => ({
  dx: ((i % 7) - 3) * 66 + (i % 2 ? 14 : -14),
  dt: (i % 4) * 0.07,
  r: 18 + (i % 3) * 10,
}));

const MICRO_VAPOR = [
  { x: 400, t0: T_CALOR + 0.05 },
  { x: 675, t0: T_CALOR + 0.35 },
  { x: 485, t0: T_SECARSE - 0.25 },
  { x: 605, t0: T_SECARSE + 0.05 },
];

// dibuja una oleada de flechas de calor que suben del metal, chocan en el colchón y rebotan hacia abajo
function oleadaCalor(c, t, tInicio, tChoque, tFin, opacidad) {
  if (opacidad <= 0.01 || t < tInicio || t > tFin) return;
  const xs = [340, 440, 540, 640, 740];
  const ida = p.llega(p.rango(t, tInicio, tChoque));
  const rebote = p.suaviza(p.rango(t, tChoque, tChoque + 0.55));
  const fade = 1 - p.rango(t, tFin - 0.25, tFin);
  const op = opacidad * fade;
  for (let i = 0; i < xs.length; i++) {
    const fx = xs[i];
    if (rebote < 0.42) {
      e.flecha(c, fx, Y_METAL + 78, fx, Y_METAL - 52, {
        u: ida * (1 - rebote * 0.8),
        papel: "acento",
        grosor: 16,
        opacidad: op * (1 - rebote * 1.9),
      });
    }
    if (rebote > 0.04) {
      const y0 = Y_METAL - 54;
      const y1 = y0 + 185 * p.llega(rebote);
      const desv = (i - 2) * 38 * rebote;
      e.flecha(c, fx, y0, fx + desv, y1, {
        u: Math.min(1, rebote * 1.7),
        papel: "acento",
        grosor: 16,
        opacidad: op,
      });
    }
  }
  if (t >= tChoque && t < tChoque + 0.42) {
    const f = p.rango(t, tChoque, tChoque + 0.42);
    for (const fx of [390, 540, 690]) {
      e.objeto(c, (g) => e.pieza(g, (q) => p.ovalo(q, fx, Y_METAL - 52, 48 * p.llega(f), 14), "#ffffff", { plano: true }), {
        opacidad: (1 - f) * op,
        sinSombra: true,
      });
    }
  }
}

export function pinta(c, t) {
  e.fondo(c, { disco: [540, 1050, 470] });

  p.pantalla(c, camara(t), () => {
    for (let i = 0; i < 8; i++) {
      llama(c, 130 + i * 116, Y_METAL + 250, 145, t, i + 55, { intensidad: 1.15 });
    }
    e.objeto(c, (g) => {
      e.caja(g, -200, Y_METAL, 1480, 320, 24, ["#e43d22", "#ff774a"]);
      e.caja(g, -200, Y_METAL, 1480, 34, 10, ["#ff9a5a", "#ffc28e"], { plano: true });
      e.caja(g, -200, Y_METAL + 140, 1480, 46, 12, ["#b82814", "#cf371e"], { plano: true });
    });

    const naceVapor = p.llega(p.rango(t, ESTALLA_VAPOR - 0.08, ESTALLA_VAPOR + 0.32));
    const levanta = p.suaviza(p.rango(t, F7.en("gas"), T_METAL + 0.1));
    const flotaOsc = t > T_METAL && t < FIN - 0.28 ? Math.sin((t - T_METAL) * 4.4) * 20 : 0;
    const yBaseGota = p.mezcla(1292, 1105, levanta) + flotaOsc;
    const rGota = 265;
    const yCentroGota = yBaseGota - rGota * 0.88;

    if (naceVapor < 0.95) {
      const opTira = 1 - naceVapor;
      const vib = 7 * p.ondula(t * 28, 3);
      e.objeto(c, (g) => {
        e.caja(g, 310, yBaseGota - 14 + vib, 460, 28, 14, "principal", { plano: true });
      }, { opacidad: opTira, sinSombra: true });
    }

    for (let i = 0; i < BURBUJAS_BASE.length; i++) {
      const b = BURBUJAS_BASE[i];
      const u = (t - (ESTALLA_VAPOR - 0.05 + b.dt)) / 0.85;
      if (u <= 0 || u >= 1) continue;
      const bx = 540 + b.dx * (0.7 + 0.4 * u);
      const by = Y_METAL - 18 - 44 * Math.sin(Math.PI * u * 0.9);
      bolitaVapor(c, bx, by, b.r * Math.sin(Math.PI * u), Math.sin(Math.PI * u) * 0.95);
    }

    if (naceVapor > 0.01) {
      const yCojin = p.mezcla(Y_METAL - 34, Y_METAL - 74, levanta);
      const hCojin = p.mezcla(56, 78, levanta) * (1 + 0.06 * Math.sin(t * 6));
      cojinVapor(c, 540, yCojin, 435 * naceVapor, hCojin * naceVapor, t, { escudo: 0.35 + 0.38 * levanta, opacidad: 0.97 });
    }

    const opLevanta = p.visible(t, F7.en("ese"), F8.desde - 0.1, 0.18);
    if (opLevanta > 0.01) {
      const uArr = p.llega(p.rango(t, F7.en("gas"), LEVANTA + 0.35));
      for (const fx of [390, 540, 690]) {
        e.flecha(c, fx, Y_METAL - 70, fx, Y_METAL - 70 - 135 * levanta - 35, {
          u: uArr,
          papel: "invisible",
          grosor: 15,
          opacidad: opLevanta,
        });
      }
    }

    // dos oleadas seguidas de flechas de calor chocando y rebotando contra el vapor (21.9 - 24.3 s)
    const opCalor = p.visible(t, F8.en("vapor") - 0.12, FIN - 0.2, 0.15);
    oleadaCalor(c, t, F8.en("vapor") - 0.1, FRENA + 0.04, T_CALOR + 0.55, opCalor);
    oleadaCalor(c, t, T_CALOR + 0.32, T_SECARSE - 0.08, FIN - 0.2, opCalor);

    const tiemblaGota = t < ESTALLA_VAPOR + 0.3 ? 0.85 : t < FIN - 0.25 ? 0.42 : 0.08;
    const aplastaGota = 0.08 * p.latido(t, ESTALLA_VAPOR, 0.14) - 0.06 * p.latido(t, LEVANTA, 0.2) + (t > T_METAL && t < FIN - 0.28 ? 0.05 * Math.cos(t * 4.4) : 0);
    e.objeto(c, (g) => gota(g, 540, yCentroGota, rGota, {
      aplasta: aplastaGota,
      tiembla: tiemblaGota,
      t,
      burbuja: p.rango(t, F6.desde, ESTALLA_VAPOR) * 0.65,
      calorBase: 0.78,
    }));

    for (const mv of MICRO_VAPOR) {
      const u = (t - mv.t0) / 1.15;
      if (u <= 0 || u >= 1) continue;
      bolitaVapor(c, mv.x, yBaseGota - 20 - 110 * u, 14 + 10 * u, Math.sin(Math.PI * u) * 0.75);
    }
  });
}
