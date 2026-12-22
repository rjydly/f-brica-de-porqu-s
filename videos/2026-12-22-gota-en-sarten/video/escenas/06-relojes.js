// «A ciento sesenta y ocho grados se esfumó, pero a doscientos dos aguantó más de dos minutos y medio.»
// Dos sartenes iguales lado a lado con cronómetros grandes encima. La gota derecha bota con energía y la cámara
// acompaña suavemente el contraste al llegar a «doscientos dos» y «dos minutos y medio».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, reloj, sartenMini } from "../comun.js";

export const empieza = "a@10";

const F10 = voz.frase(10);
const T_168 = F10.en("sesenta");
export const ESFUMO = F10.en("esfumo");
const T_202 = F10.en("doscientos");
const T_AGUANTO = F10.en("aguanto");
export const DOS_MIN = F10.en("minutos");
const T_MEDIO = F10.en("medio");
const FIN = voz.frase(11).desde - 0.03;

const LX = 305, RX = 775, Y_SARTEN = 1235, W_SARTEN = 355;
const Y_RELOJ = 805, R_RELOJ = 124;

const camara = (t) => ({
  x: p.recorrido([
    [F10.desde, 540],
    [ESFUMO, 515],
    [T_202, 540],
    [T_MEDIO, 580],
    [FIN - 0.24, 580],
  ])(t),
  y: p.recorrido([
    [F10.desde, 995],
    [T_202, 995],
    [T_MEDIO, 980],
    [FIN - 0.24, 980],
  ])(t),
  zoom: p.recorrido([
    [F10.desde, 0.98],
    [ESFUMO, 1.02],
    [T_202, 0.98],
    [T_MEDIO, 1.05],
    [FIN - 0.24, 1.05],
  ])(t),
});

const NUBE_ESFUMA = (() => {
  const az = p.azar("esfuma10");
  return Array.from({ length: 12 }, (_, i) => ({
    dx: az.entre(-100, 100),
    dt: (i % 4) * 0.07,
    alto: az.entre(150, 290),
    r: az.entre(16, 28),
  }));
})();

export function pinta(c, t) {
  e.fondo(c);

  p.pantalla(c, camara(t), () => {
    e.bola(c, LX, Y_RELOJ + 145, 210, e.color.fondo2, { plano: true });
    e.bola(c, RX, Y_RELOJ + 145, 210, e.color.fondo2, { plano: true });

    e.cifra(c, LX, 585, "168 °C", { tam: 58, papel: "acento", opacidad: p.llega(p.rango(t, F10.desde + 0.12, T_168)) });
    e.cifra(c, RX, 585, "202 °C", { tam: 58, papel: "mal", opacidad: p.llega(p.rango(t, F10.desde + 0.12, T_202 - 0.5)) });

    sartenMini(c, LX, Y_SARTEN, W_SARTEN, t, { calor: 0.72, fuego: 0.85, mango: "izq" });
    sartenMini(c, RX, Y_SARTEN, W_SARTEN, t, { calor: 1.0, fuego: 1.32, mango: "der" });

    // ---- RELOJES CRONÓMETRO ----
    const vueltasIzq = p.entre(t, F10.desde, ESFUMO + 0.15, 0, 0.14, p.llega);
    reloj(c, LX, Y_RELOJ, R_RELOJ, {
      vueltas: vueltasIzq,
      sector: vueltasIzq,
      papelAro: "metal",
      colorSector: "mal",
    });

    const vueltasDer = p.recorrido([
      [F10.desde, 0],
      [T_202, 0.35],
      [T_AGUANTO, 0.95],
      [DOS_MIN, 2.05],
      [T_MEDIO + 0.25, 2.5],
      [FIN - 0.22, 2.5],
    ])(t);
    reloj(c, RX, Y_RELOJ, R_RELOJ, {
      vueltas: vueltasDer,
      sector: Math.min(1, vueltasDer / 2.5),
      papelAro: "metal",
      colorSector: "bien",
    });

    // ---- GOTA IZQUIERDA (168 °C): hierve y se esfuma en «esfumó» ----
    const finIzq = ESFUMO + 0.55;
    if (t < finIzq) {
      const chafa = p.llega(p.rango(t, T_168, ESFUMO)) * 0.62;
      const encoge = 1 - p.parte(p.rango(t, ESFUMO - 0.08, finIzq));
      const rIzq = 78 * encoge;
      if (rIzq > 2) {
        e.objeto(c, (g) => gota(g, LX, Y_SARTEN - 102 + 42 * chafa + (1 - encoge) * 20, rIzq, {
          chafa,
          burbuja: 0.9,
          tiembla: 0.95,
          t,
        }), { opacidad: p.limita(encoge * 1.4, 0, 1) });
      }
    }
    for (const nb of NUBE_ESFUMA) {
      const u = (t - (ESFUMO - 0.1 + nb.dt)) / 1.05;
      if (u <= 0 || u >= 1) continue;
      bolitaVapor(c, LX + nb.dx * (0.45 + 0.9 * u), Y_SARTEN - 68 - nb.alto * p.llega(u), nb.r * (0.6 + 0.8 * u), Math.sin(Math.PI * u));
    }

    // ---- GOTA DERECHA (202 °C): patina y da saltos altos durante todo el cronometraje ----
    const activo = t < FIN - 0.25 ? 1 : 0;
    const xDer = RX + activo * Math.sin(t * 4.8) * 68;
    const saltoDer = activo * Math.abs(Math.sin(t * 5.8)) * 78;
    cojinVapor(c, xDer, Y_SARTEN - 52, 142, 36, t, { escudo: 0.5 });
    e.objeto(c, (g) => gota(g, xDer, Y_SARTEN - 134 - saltoDer, 82, {
      aplasta: activo ? 0.16 * Math.cos(t * 11.6) : 0,
      tiembla: activo ? 0.45 : 0.08,
      t,
      calorBase: 0.9,
    }));

    // placa «2:30 +» con pulso en «minutos»
    const opTiempo = p.llega(p.rango(t, DOS_MIN - 0.1, DOS_MIN + 0.15));
    if (opTiempo > 0.01) {
      const pulso = 1 + 0.14 * p.latido(t, T_MEDIO + 0.05, 0.2);
      c.save();
      c.translate(RX, Y_RELOJ + 168);
      c.scale(pulso, pulso);
      e.cifra(c, 0, 0, "2:30 +", { tam: 50, papel: "bien", opacidad: opTiempo });
      c.restore();
    }
  });
}
