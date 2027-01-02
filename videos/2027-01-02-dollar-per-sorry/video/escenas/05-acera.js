// «The average person says sorry about 8 times a day.»
// La acera con contrapicado: el contador crece hasta llenar el cielo mientras Nora camina
// rodeada de burbujas "sorry!" que van subiendo la cuenta hasta el gran "8 / TIMES A DAY".
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ACERA_SUELO,
  NORA,
  acera,
  burbujaSorry,
  contador,
  sombra,
} from "../comun.js";

export const empieza = "average@5";
const F = voz.frase(5);
export const CRECE = 9.75;
export const BUB1 = F.en("says");
export const BUB2 = F.en("sorry");
export const BUB3 = F.en("about");
export const OCHO = F.en("8");
export const TIMES = F.en("times");
export const DIA = F.en("day");

const BURBUJAS = [
  { t0: BUB1, x: 185, y: 1155, lado: 1, tam: 42 },
  { t0: BUB2, x: 645, y: 1120, lado: -1, tam: 40 },
  { t0: BUB3, x: 215, y: 1275, lado: 1, tam: 40 },
  { t0: OCHO, x: 745, y: 1245, lado: -1, tam: 42 },
];

export function pinta(c, t) {
  // Desplazamiento lateral de la acera (ralentiza suavemente antes del corte).
  const scroll = p.recorrido([[CRECE, 0], [OCHO, 180], [12.16, 290], [F.hasta + 0.35, 290]])(t);
  const crowdDrift = scroll * 1.45;

  // Nora camina a buen ritmo por la acera y se frena para reposar al final.
  const noraX = p.recorrido([[CRECE, 255], [BUB2, 370], [OCHO, 455], [12.12, 575], [F.hasta + 0.35, 575]])(t);
  const caminando = t < 12.05;
  const pose = caminando
    ? ["camina", "quieto", p.suaviza(p.rango(t, 11.75, 12.08))]
    : "quieto";

  // El contador crece desde tamaño medio sobre Nora hasta dominar el cielo (sin tocar y 330-510).
  const uCrece = p.rango(t, CRECE, CRECE + 0.62);
  const cX = p.entre(t, CRECE, CRECE + 0.58, 355, 540, p.llega);
  const cY = p.entre(t, CRECE, CRECE + 0.58, 795, 768, p.llega);
  const cW = p.entre(t, CRECE, CRECE + 0.62, 410, 680, (u) => p.rebota(u, 0.85));

  // El dígito sube con cada burbuja "sorry!" hasta el 8 gigante.
  const numTxt = t < BUB1 ? "3"
    : t < BUB2 ? "4"
    : t < BUB3 ? "5"
    : t < OCHO - 0.07 ? "6"
    : t < OCHO ? "7"
    : "8";

  const pulso = Math.max(
    p.latido(t, BUB1 + 0.02, 0.09) * 0.45,
    p.latido(t, BUB2 + 0.02, 0.09) * 0.45,
    p.latido(t, BUB3 + 0.02, 0.09) * 0.45,
    p.latido(t, OCHO + 0.04, 0.22),
  );
  const pulso8 = p.latido(t, OCHO + 0.04, 0.22);

  acera(c, t, { desplazaX: scroll, conFarolas: true });

  // Multitud paseando por la acera detrás de Nora (mira hacia el cielo cuando sale el 8).
  p.multitud(c, e, {
    x0: -180 - crowdDrift,
    x1: 1680 - crowdDrift,
    suelo: 1495,
    alto: 360,
    n: 10,
    filas: 1,
    pose: "camina",
    cara: t < OCHO + 0.06 ? ["normal", "contento", "duda"] : ["susto", "duda"],
    mira: -1,
    t,
    semilla: 19,
  });

  // Resplandor solar/verde tras el contador gigante.
  const grad = c.createRadialGradient(cX, cY, 60, cX, cY, 440 + 80 * pulso8);
  grad.addColorStop(0, p.alfa("#5bff94", 0.28 + 0.24 * pulso8));
  grad.addColorStop(1, "rgba(91,255,148,0)");
  c.fillStyle = grad;
  c.fillRect(0, 480, 1080, 620);

  // Ondas y estrellitas alrededor del contador cuando marca «8» (terminan antes del cambio).
  if (t >= OCHO && t < OCHO + 0.78) {
    e.ondas(c, cX, cY, t - OCHO, {
      n: 3, r0: 230, paso: 68, ang: 0, abre: Math.PI * 2, grosor: 11, papel: "bien", velocidad: 1.4,
    });
  }
  if (pulso8 > 0.08) {
    for (const [sx, sy, giro] of [[155, 650, 0.2], [925, 665, -0.25], [140, 880, 0.4], [940, 875, -0.35]]) {
      e.pieza(c, (q) => p.estrella(q, sx, sy, 5, 34 * pulso8, 15 * pulso8, giro + t * 2), "acento", { plano: true, grosor: 5 });
    }
  }

  // El contador gigante en el cielo.
  contador(c, cX, cY + 4 * Math.sin(t * 2.5) * uCrece, cW * (1 + 0.06 * pulso8), numTxt, {
    encendido: 1,
    pulso,
    tamTexto: 1 + 0.16 * pulso8,
    t,
  });

  // Placa "TIMES A DAY" debajo del contador al llegar a «8».
  if (t >= OCHO - 0.02) {
    const s = p.rebota(p.rango(t, OCHO - 0.02, OCHO + 0.24));
    c.save();
    c.translate(540, 1002);
    c.scale(s, s);
    e.cifra(c, 0, 0, "TIMES A DAY", { tam: 46, papel: "acento" });
    c.restore();
  }

  // Nora caminando por la acera bajo el contador gigante.
  const noraSuelo = ACERA_SUELO + 65;
  sombra(c, noraX, noraSuelo + 5, 130);
  e.objeto(c, (c) => p.persona(c, e, {
    x: noraX,
    suelo: noraSuelo,
    alto: 620,
    quien: NORA,
    pose,
    cara: t < OCHO ? "preocupado" : "susto",
    mira: t < OCHO + 0.25 ? 0.9 : 0.2,
    miraY: t < OCHO + 0.25 ? -0.15 : -0.8,
    t,
    ritmo: 1.25,
    habla: BURBUJAS.some((b) => t >= b.t0 && t < b.t0 + 0.25),
    sudor: t >= BUB2 && t < DIA,
  }));

  // Burbujas "sorry!" que saltan a cada paso y flotan ligeramente antes de desaparecer.
  for (const b of BURBUJAS) {
    if (t < b.t0 - 0.02 || t > b.t0 + 0.92) continue;
    const dt = Math.max(0, t - b.t0);
    const k = p.rebota(p.rango(t, b.t0 - 0.02, b.t0 + 0.18));
    const op = p.visible(t, b.t0 - 0.02, b.t0 + 0.9, 0.15);
    burbujaSorry(c, b.x, b.y - dt * 28, "sorry!", {
      lado: b.lado,
      tam: b.tam,
      k,
      opacidad: op,
    });
  }
}
