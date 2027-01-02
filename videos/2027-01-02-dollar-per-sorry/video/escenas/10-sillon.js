// «Send this to someone who apologizes to furniture.»
// El mismo salón ahora de día: Nora abraza con cariño al sillón naranja, que se sonroja
// y sonríe tímidamente mientras unos billetes caen flotando como hojas alrededor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  NORA,
  SALON_SUELO,
  billeteRapido,
  burbujaSorry,
  corazon,
  salonDia,
  sillon,
  sombra,
} from "../comun.js";

export const empieza = "send@9";
const F = voz.frase(9);
export const INICIO = 22.49;
export const APOLOGIZES = F.en("apologizes");
export const FURNITURE = F.en("furniture");

const SILLON_X = 640, SILLON_SUELO = SALON_SUELO - 5, SILLON_W = 500;
const NORA_X = 325, NORA_SUELO = SALON_SUELO + 15, NORA_ALTO = 820;

// 7 billetes que caen despacio como hojas de otoño desde el primer fotograma hasta el final.
const rL = p.azar("sillon-hojas");
const HOJAS = Array.from({ length: 7 }, (_, i) => ({
  x0: 145 + i * 130 + rL.entre(-35, 35),
  yStart: 525 + (i % 3) * 165,
  yEnd: 1595 + (i % 2) * 45,
  vY: rL.entre(145, 205),
  amp: rL.entre(38, 66),
  freq: rL.entre(2.1, 3.3),
  fase: rL.entre(0, Math.PI * 2),
  w: rL.entre(112, 134),
  delante: false,
}));

const CORAZONES_SILLON = [
  { t0: FURNITURE - 0.04, x: 645, y: 1110, vx: -12, w: 46 },
  { t0: FURNITURE + 0.08, x: 760, y: 1105, vx: 24, w: 42 },
  { t0: FURNITURE + 0.18, x: 705, y: 1065, vx: 6, w: 40 },
];

export function pinta(c, t) {
  // Cámara: arranca cerca del abrazo y se aleja suavemente hasta mostrar el salón de día entero.
  const uAbre = p.suaviza(p.rango(t, INICIO, 24.45));
  const camX = p.mezcla(495, 540, uAbre);
  const camY = p.mezcla(1110, 960, uAbre);
  const zoom = p.mezcla(1.16, 1.0, uAbre);

  // Achuchón cariñoso en «apologizes» y sonrojo máximo en «furniture».
  const aprieta = p.latido(t, APOLOGIZES + 0.2, 0.35) + 0.45 * p.latido(t, FURNITURE + 0.06, 0.32);
  const rubor = p.mezcla(0.28, 1.0, p.suaviza(p.rango(t, APOLOGIZES - 0.05, FURNITURE + 0.12)));
  const noraGiro = 0.14 + 0.05 * Math.min(1, aprieta);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    salonDia(c, t, { viento: 0.35 });

    // Hojas de billete cayendo por detrás del abrazo.
    const hojasAtras = [];
    const hojasFrente = [];
    for (const h of HOJAS) {
      const s = t - INICIO;
      const y = h.yStart + s * h.vY;
      if (y > h.yEnd + 90) {
        // Reaparece suavemente solo si aún falta bastante, si no reposa en la alfombra.
        const pos = { x: h.x0 + Math.sin(h.fase) * h.amp * 0.4, y: h.yEnd, ang: 0.08 * Math.sin(h.fase), ondula: 0.1 };
        hojasAtras.push({ h, pos });
        continue;
      }
      const finU = p.rango(y, h.yEnd - 80, h.yEnd);
      const yReal = Math.min(h.yEnd, y);
      const xReal = h.x0 + Math.sin(s * h.freq + h.fase) * h.amp * (1 - 0.65 * finU);
      const ang = Math.cos(s * h.freq + h.fase) * 0.48 * (1 - 0.85 * finU);
      const ondula = Math.sin(s * h.freq * 1.4 + h.fase) * 0.72 * (1 - 0.85 * finU);
      const item = { h, pos: { x: xReal, y: yReal, ang, ondula } };
      if (h.delante) hojasFrente.push(item);
      else hojasAtras.push(item);
    }

    if (hojasAtras.length) {
      e.objeto(c, (c) => {
        for (const { h, pos } of hojasAtras) {
          billeteRapido(c, pos.x, pos.y, h.w, { ang: pos.ang, ondula: pos.ondula });
        }
      }, { sinSombra: true });
    }

    // Sillón naranja con su carita tímida sonriente (totalmente visible y sin tapar).
    sombra(c, SILLON_X, SILLON_SUELO + 6, 245, 0.24);
    sillon(c, SILLON_X, SILLON_SUELO, SILLON_W, {
      cara: 1,
      rubor,
      aprieta: Math.min(1, aprieta) * 0.75,
      t,
    });

    // Nora abrazando con ternura la esquina superior izquierda del sillón.
    const manoD = [482 + 10 * Math.min(1, aprieta), 1185 + 8 * Math.min(1, aprieta)];
    sombra(c, NORA_X, NORA_SUELO + 6, 155, 0.22);
    e.objeto(c, (c) => p.persona(c, e, {
      x: NORA_X,
      suelo: NORA_SUELO,
      alto: NORA_ALTO,
      quien: NORA,
      pose: "quieto",
      cara: "feliz",
      mira: 0.9,
      miraY: 0.22,
      giro: noraGiro,
      t,
      habla: t >= APOLOGIZES && t < APOLOGIZES + 0.45,
      manoD,
    }));

    // Burbuja "sorry!" sobre Nora en «apologizes».
    if (t >= APOLOGIZES - 0.02 && t < 24.55) {
      const kB = p.rebota(p.rango(t, APOLOGIZES - 0.02, APOLOGIZES + 0.2));
      const opB = p.visible(t, APOLOGIZES - 0.02, 24.52, 0.16);
      burbujaSorry(c, 205, 760 - 8 * p.rango(t, APOLOGIZES, 24.5), "sorry!", {
        lado: 1,
        tam: 42,
        k: kB,
        opacidad: opB,
      });
    }

    // Corazoncitos tímidos flotando sobre el sillón en «furniture».
    const cVivos = CORAZONES_SILLON.filter((h) => t >= h.t0 && t <= h.t0 + 1.15);
    if (cVivos.length) {
      e.objeto(c, (c) => {
        for (const h of cVivos) {
          const s = t - h.t0;
          const u = s / 1.15;
          const k = p.rebota(p.rango(s, 0, 0.22));
          const op = 1 - p.rango(u, 0.65, 1);
          c.save();
          c.globalAlpha *= op;
          corazon(c, h.x + h.vx * s, h.y - 120 * s, h.w * k, { ang: Math.sin(s * 5) * 0.16 });
          c.restore();
        }
      }, { sinSombra: true });
    }

    // Hojas de billete flotando por delante.
    if (hojasFrente.length) {
      e.objeto(c, (c) => {
        for (const { h, pos } of hojasFrente) {
          billeteRapido(c, pos.x, pos.y, h.w, { ang: pos.ang, ondula: pos.ondula });
        }
      }, { sinSombra: true });
    }
  });
}
