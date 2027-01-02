// «But the sorry that matters, you'd say it for free.»
// De noche en el sofá: Teo, triste, abraza una almohada; Nora se acerca, le pide perdón
// y lo abraza. El contador "$0" se derrite arriba en corazones rojos: no sale ni un dólar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  NORA,
  SALON_SUELO,
  TEO,
  almohada,
  burbujaSorry,
  contador,
  corazon,
  salonNoche,
  sofa,
  sombra,
} from "../comun.js";

export const empieza = "but@8";
const F = voz.frase(8);
export const INICIO = 20.05;
export const SORRY = F.en("sorry");
export const MATTERS = F.en("matters");
export const YOUD = F.en("youd");
export const FREE = F.en("free");

const SOFA_X = 525, SOFA_SUELO = SALON_SUELO + 15, SOFA_W = 880;
const CONT_X = 525, CONT_Y = 708, CONT_W = 470;
const TEO_X = 710, PERSONA_SUELO = 1665, PERSONA_ALTO = 740;

// 12 corazones que nacen al derretirse el contador y flotan suavemente hacia arriba.
const rH = p.azar("sofa-corazones");
const CORAZONES = Array.from({ length: 12 }, (_, i) => ({
  t0: (i < 4 ? YOUD + 0.14 : FREE - 0.12) + i * 0.048,
  x0: CONT_X + rH.entre(-195, 195),
  y0: CONT_Y + rH.entre(25, 115),
  vx: rH.entre(-42, 42),
  vy: rH.entre(115, 225),
  w: rH.entre(38, 66),
  fase: rH.entre(0, Math.PI * 2),
  color: i % 3 === 0 ? "#ff7a98" : "secundario",
}));

export const CORAZONES_T = Number(FREE.toFixed(3));

export function pinta(c, t) {
  // Nora se acerca a Teo y lo abraza desde «sorry» / «matters».
  const uAcerca = p.suaviza(p.rango(t, SORRY - 0.1, MATTERS + 0.25));
  const noraX = p.mezcla(315, 355, uAcerca);
  const noraGiro = 0.06 * uAcerca;
  const teoGiro = -0.03 * uAcerca;

  // El contador "$0" se derrite a partir de «you'd» y desaparece por completo antes del corte.
  const derrite = p.suaviza(p.rango(t, YOUD - 0.08, FREE + 0.24));
  const contOp = 1 - p.rango(t, FREE + 0.06, FREE + 0.42);
  const calidez = p.suaviza(p.rango(t, MATTERS, FREE + 0.25));

  // Expresión de Teo: triste → escucha → sonríe agradecido en «free».
  const teoCara = t < MATTERS + 0.15 ? "triste" : t < FREE - 0.12 ? "preocupado" : "feliz";
  const noraCara = t < FREE - 0.1 ? "preocupado" : "contento";

  salonNoche(c, t, { luzLampara: 1, conCuadro: false });

  // Resplandor rosado cálido cuando el contador se convierte en corazones.
  if (calidez > 0.02) {
    const grad = c.createRadialGradient(535, 920, 40, 535, 980, 560);
    grad.addColorStop(0, p.alfa("#ff7a98", 0.24 * calidez));
    grad.addColorStop(1, "rgba(255,122,152,0)");
    c.fillStyle = grad;
    c.fillRect(0, 480, 1080, 1050);
  }

  // Sofá del salón nocturno.
  sombra(c, SOFA_X, SOFA_SUELO + 10, SOFA_W * 0.54, 0.34);
  sofa(c, SOFA_X, SOFA_SUELO, SOFA_W, { noche: true });

  // Sombras suaves de contacto en la alfombra.
  sombra(c, noraX, PERSONA_SUELO + 6, 130, 0.22);
  sombra(c, TEO_X, PERSONA_SUELO + 6, 135, 0.22);

  // Teo sentado abrazando fuerte su almohada crema.
  e.objeto(c, (c) => p.persona(c, e, {
    x: TEO_X,
    suelo: PERSONA_SUELO,
    alto: PERSONA_ALTO,
    quien: TEO,
    pose: "sentado",
    cara: teoCara,
    mira: p.entre(t, INICIO, MATTERS + 0.2, 0.1, -0.78),
    miraY: p.entre(t, INICIO, FREE, 0.25, -0.15),
    giro: teoGiro,
    t,
    manoI: [TEO_X - 54, 1475],
    manoD: [TEO_X + 54, 1475],
    delante: (c, r) => almohada(c, r.pecho[0] - 4, r.pecho[1] + 24, 175, { ang: -0.07 }),
  }));

  // Nora sentada junto a él, acercando su mano derecha al brazo de Teo.
  const manoD = [p.mezcla(465, 575, uAcerca), p.mezcla(1475, 1435, uAcerca)];
  e.objeto(c, (c) => p.persona(c, e, {
    x: noraX,
    suelo: PERSONA_SUELO,
    alto: PERSONA_ALTO,
    quien: NORA,
    pose: "sentado",
    cara: noraCara,
    mira: 0.85,
    miraY: -0.05,
    giro: noraGiro,
    t,
    habla: t >= SORRY && t < SORRY + 0.45,
    manoD,
  }));

  // Burbuja tierna "sorry!" cuando Nora se lo dice a Teo.
  if (t >= SORRY - 0.02 && t < FREE - 0.02) {
    const kB = p.rebota(p.rango(t, SORRY - 0.02, SORRY + 0.2));
    const opB = p.visible(t, SORRY - 0.02, FREE - 0.04, 0.16);
    burbujaSorry(c, 215, 985 - 10 * p.rango(t, SORRY, FREE), "sorry!", {
      lado: 1,
      tam: 42,
      k: kB,
      opacidad: opB,
    });
  }

  // Contador "$0" arriba: aparece en escena, se derrite y se disuelve en corazones (ni un dólar sale).
  if (contOp > 0.01) {
    const sEntra = p.llega(p.rango(t, INICIO, INICIO + 0.25));
    const opIn = 0.65 + 0.35 * sEntra;
    p.enCapa(c, (g) => {
      contador(g, CONT_X, CONT_Y, CONT_W, "$0", {
        encendido: 1 - 0.6 * derrite,
        derrite,
        ranura: true,
        t,
      });
    }, { opacidad: opIn * contOp });
  }

  // Corazones rojos que nacen del contador derretido y flotan hacia arriba.
  const corazonesVivos = [];
  for (const h of CORAZONES) {
    const s = t - h.t0;
    if (s < 0 || s > 1.05) continue;
    const u = s / 1.05;
    const hx = h.x0 + h.vx * s + Math.sin(s * 6 + h.fase) * 18;
    const hy = h.y0 - h.vy * s;
    const escala = p.rebota(p.rango(s, 0, 0.22));
    const op = 1 - p.rango(u, 0.62, 1);
    if (hy > 535 && op > 0.02) {
      corazonesVivos.push({ hx, hy, w: h.w * escala, ang: Math.sin(s * 4 + h.fase) * 0.22, color: h.color, op });
    }
  }
  if (corazonesVivos.length) {
    e.objeto(c, (c) => {
      for (const h of corazonesVivos) {
        c.save();
        c.globalAlpha *= h.op;
        corazon(c, h.hx, h.hy, h.w, { ang: h.ang, color: h.color });
        c.restore();
      }
    }, { sinSombra: true });
  }
}
