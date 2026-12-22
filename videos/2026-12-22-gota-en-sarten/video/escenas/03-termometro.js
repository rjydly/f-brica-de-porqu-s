// «Por debajo de cien grados, se aplana y se va despacio. Si pasa de cien, silba y se seca al momento. Pero hacia
// ciento noventa y tres grados, pasa lo contrario.»
// La sartén con el termómetro grande al lado recorre los tres regímenes sin corte, con disco de fondo distinto al de
// la comparación anterior y con la primera gota entrando desde el primer fotograma.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, sarten, termometro } from "../comun.js";

export const empieza = "por@3";

const F3 = voz.frase(3), F4 = voz.frase(4), F5 = voz.frase(5);
const T_CIEN3 = F3.en("cien");
const T_APLANA = F3.en("aplana");
const T_DESPACIO = F3.en("despacio");
const T_PASA4 = F4.en("pasa");
const T_CIEN4 = F4.en("cien");
export const SILBA = F4.en("silba");
const T_SECA = F4.en("seca");
const T_MOMENTO = F4.en("momento");
const T_CIENTO5 = F5.en("ciento");
const T_GRADOS5 = F5.en("grados");
const T_PASA5 = F5.en("pasa");
const T_CONTRARIO = F5.en("contrario");
const FIN = voz.frase(6).desde - 0.03;

export const GOTA1 = 8.88;
export const GOTA2 = 11.46;
export const GOTA3 = 15.48;

const SX = 435, Y_SARTEN = 1230;
const TX = 855, TY = 1320, TH = 560;

// arranca centrando más el termómetro y la gota entrando para marcar contraste neto tras el corte anterior
const camara = (t) => ({
  x: p.recorrido([
    [F3.desde - 0.03, 585],
    [T_APLANA - 0.1, 515],
    [T_PASA4, 560],
    [SILBA, 515],
    [T_CIENTO5, 555],
    [T_PASA5, 515],
    [FIN - 0.25, 515],
  ])(t),
  y: p.recorrido([
    [F3.desde - 0.03, 1005],
    [T_APLANA - 0.1, 1085],
    [T_PASA4, 1040],
    [SILBA, 1075],
    [T_CIENTO5, 1035],
    [T_PASA5, 1070],
    [FIN - 0.25, 1070],
  ])(t),
  zoom: p.recorrido([
    [F3.desde - 0.03, 1.04],
    [T_APLANA - 0.1, 1.01],
    [T_PASA4, 0.96],
    [SILBA, 1.01],
    [T_CIENTO5, 0.94],
    [T_PASA5, 0.99],
    [FIN - 0.25, 0.99],
  ])(t),
});

const HILOS_LENTOS = Array.from({ length: 8 }, (_, i) => ({
  dx: ((i % 4) - 1.5) * 42,
  t0: T_APLANA + 0.15 + i * 0.14,
}));

const RAFAGA_SECA = (() => {
  const az = p.azar("rafagaSeca");
  return Array.from({ length: 13 }, (_, i) => ({
    dx: az.entre(-110, 110),
    t0: T_SECA - 0.08 + (i % 5) * 0.055,
    alto: az.entre(160, 290),
    r: az.entre(13, 27),
  }));
})();

export function pinta(c, t) {
  e.fondo(c, { disco: [560, 1040, 475] });

  const temp = p.recorrido([
    [F3.desde - 0.03, 80],
    [T_PASA4 - 0.15, 80],
    [T_CIEN4 + 0.15, 128],
    [T_MOMENTO + 0.2, 132],
    [T_CIENTO5, 132],
    [T_GRADOS5, 193],
    [FIN, 193],
  ])(t);

  const calor = p.recorrido([
    [F3.desde - 0.03, 0.35],
    [T_PASA4 - 0.15, 0.35],
    [T_CIEN4 + 0.15, 0.62],
    [T_CIENTO5, 0.62],
    [T_GRADOS5, 1.0],
    [FIN, 1.0],
  ])(t);

  const fuego = p.recorrido([
    [F3.desde - 0.03, 0.45],
    [T_PASA4 - 0.15, 0.45],
    [T_CIEN4 + 0.15, 1.05],
    [T_CIENTO5, 1.05],
    [T_GRADOS5, 1.25],
    [FIN, 1.25],
  ])(t);

  p.pantalla(c, camara(t), () => {
    sarten(c, Y_SARTEN, t, { x0: 70, x1: 775, mango: "izq", calor, fuego });

    const resalta = p.latido(t, T_CIEN3 + 0.08, 0.2) + p.latido(t, T_CIEN4 + 0.08, 0.2) + p.latido(t, T_GRADOS5 + 0.08, 0.25);
    termometro(c, TX, TY, TH, { temp, max: 220, etiqueta: `${Math.round(temp)} °C`, resalta });

    // ==================== FASE 1 (<100 °C): se aplana y se va despacio ====================
    if (t < T_PASA4) {
      const cae1 = p.rango(t, F3.desde - 0.03, GOTA1);
      const chafa = p.llega(p.rango(t, T_APLANA - 0.12, T_APLANA + 0.35));
      const encoge = 1 - p.rango(t, T_DESPACIO - 0.25, T_PASA4 - 0.12);
      const r1 = 88 * Math.max(0, encoge);
      const y1 = cae1 < 1 ? p.mezcla(720, Y_SARTEN - 104, cae1 * cae1) : Y_SARTEN - 104 + 46 * chafa + (1 - encoge) * 20;
      if (r1 > 2) {
        e.objeto(c, (g) => gota(g, SX, y1, r1, {
          estira: (1 - cae1) * 0.65,
          chafa,
          tiembla: t > GOTA1 ? 0.25 : 0,
          t,
        }), { opacidad: p.limita(encoge * 1.5, 0, 1) });
      }
      for (let i = 0; i < HILOS_LENTOS.length; i++) {
        const h = HILOS_LENTOS[i];
        const u = (t - h.t0) / 1.15;
        if (u <= 0 || u >= 1) continue;
        bolitaVapor(c, SX + h.dx + Math.sin(u * 5 + i) * 14, Y_SARTEN - 68 - 190 * u, 8 + 14 * u, Math.sin(Math.PI * u) * 0.85);
      }
    }

    // ==================== FASE 2 (>100 °C): silba y se seca al momento ====================
    if (t >= T_PASA4 - 0.15 && t < T_CIENTO5 + 0.1) {
      const cae2 = p.rango(t, T_PASA4 + 0.1, GOTA2);
      const fin2 = T_MOMENTO + 0.25;
      const chafa2 = 0.52 * p.llega(p.rango(t, GOTA2, GOTA2 + 0.28));
      const encoge2 = 1 - p.parte(p.rango(t, T_SECA - 0.05, fin2));
      const r2 = 88 * Math.max(0, encoge2);
      const y2 = cae2 < 1 ? p.mezcla(780, Y_SARTEN - 104, cae2 * cae2) : Y_SARTEN - 104 + 40 * chafa2 + (1 - encoge2) * 20;
      if (r2 > 2 && t < fin2) {
        e.objeto(c, (g) => gota(g, SX, y2, r2, {
          estira: (1 - cae2) * 0.65,
          chafa: chafa2,
          burbuja: p.rango(t, GOTA2, GOTA2 + 0.25),
          tiembla: t > GOTA2 ? 1.1 : 0,
          t,
        }), { opacidad: p.limita(encoge2 * 1.4, 0, 1) });
      }
      const opOndas = p.visible(t, SILBA - 0.05, T_MOMENTO + 0.05, 0.12);
      if (opOndas > 0.01) {
        c.save();
        c.globalAlpha *= opOndas;
        e.ondas(c, SX, Y_SARTEN - 90, t, { r0: 95, paso: 54, ang: -Math.PI / 2, abre: 1.45, grosor: 11, papel: "claro", velocidad: 1.5 });
        c.restore();
      }
      for (const rj of RAFAGA_SECA) {
        const u = (t - rj.t0) / 0.85;
        if (u <= 0 || u >= 1) continue;
        bolitaVapor(c, SX + rj.dx * (0.4 + u), Y_SARTEN - 68 - rj.alto * p.llega(u), rj.r * (0.5 + 0.85 * u), Math.sin(Math.PI * u));
      }
    }

    // ==================== FASE 3 (193 °C): se recoge en bola y echa a rodar ====================
    if (t >= T_GRADOS5 - 0.1) {
      const cae3 = p.rango(t, T_GRADOS5, GOTA3);
      const yBase = Y_SARTEN - 142;
      let y3 = cae3 < 1 ? p.mezcla(780, yBase, cae3 * cae3) : yBase;
      const aplasta3 = 0.36 * p.latido(t, GOTA3 + 0.02, 0.08) + 0.2 * p.latido(t, T_CONTRARIO, 0.09);

      const uRueda = p.rango(t, GOTA3 + 0.05, FIN - 0.28);
      const gx = p.recorrido([
        [GOTA3, SX],
        [T_CONTRARIO - 0.05, SX + 165],
        [T_CONTRARIO + 0.38, SX - 155],
        [FIN - 0.28, SX],
      ])(t);
      if (uRueda > 0 && uRueda < 1) {
        y3 -= 48 * Math.abs(Math.sin(uRueda * Math.PI * 2.5));
      }

      const colch3 = p.llega(p.rango(t, GOTA3 - 0.02, GOTA3 + 0.16));
      if (colch3 > 0.01) {
        cojinVapor(c, gx, Y_SARTEN - 52, 180 * colch3, 28 * colch3, t, { escudo: 0.45 });
      }
      e.objeto(c, (g) => gota(g, gx, y3, 94, {
        estira: (1 - cae3) * 0.65,
        aplasta: aplasta3,
        rot: Math.sin(uRueda * Math.PI * 2) * 0.22,
        tiembla: t > GOTA3 && t < FIN - 0.25 ? 0.5 : 0.1,
        t,
        calorBase: t >= GOTA3 ? 0.9 : 0.2,
      }));
    }
  });
}
