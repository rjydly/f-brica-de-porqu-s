// «They know it's red. They can describe the stem. They just never see it.»
// Teo de pie en el salón dibuja con las dos manos el contorno de una manzana en el aire; en su burbuja solo salen RED y STEM y luego se apaga en negro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, burbuja, salonFondo, sofa, sombra } from "../comun.js";

export const empieza = "they@11";
const F11 = voz.frase(11);

export const ROJO = F11.en("red");
export const DESCRIBE = F11.en("describe");
export const TALLO = F11.en("stem");
export const NUNCA = F11.en("never");
export const VE = F11.en("see");

const TEO_X = 305;
const TEO_SUELO = 1775;
const TEO_ALTO = 1080;

// Contorno simétrico de manzana trazado con las dos manos (hombros en 197,1224 y 413,1224; alcance máx 302 px)
const IZQ_CUBICA = [
  [190, 1125],
  [35, 1230],
  [85, 1415],
  [275, 1480],
];
const DER_CUBICA = [
  [420, 1125],
  [575, 1230],
  [525, 1415],
  [335, 1480],
];
const TALLO_CURVA = [
  [305, 1190],
  [310, 1142],
  [340, 1106],
  [364, 1086],
];

function ptCubico(pts, u) {
  const s = p.limita(u);
  const k = 1 - s;
  return [
    k * k * k * pts[0][0] + 3 * k * k * s * pts[1][0] + 3 * k * s * s * pts[2][0] + s * s * s * pts[3][0],
    k * k * k * pts[0][1] + 3 * k * k * s * pts[1][1] + 3 * k * s * s * pts[2][1] + s * s * s * pts[3][1],
  ];
}

function trazaSegmento(c, pts, uFin, pasos = 20) {
  if (uFin <= 0.01) return;
  const n = Math.max(2, Math.round(pasos * p.limita(uFin)));
  c.beginPath();
  for (let i = 0; i <= n; i++) {
    const [x, y] = ptCubico(pts, (uFin * i) / n);
    if (i === 0) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.stroke();
}

export function pinta(c, t) {
  const uTrace = p.suaviza(p.rango(t, F11.desde, DESCRIBE + 0.05));
  const uStem = p.suaviza(p.rango(t, DESCRIBE - 0.04, TALLO + 0.16));
  const uApaga = p.suaviza(p.rango(t, NUNCA - 0.1, VE + 0.1));
  const uBaja = p.suaviza(p.rango(t, F11.en("just") - 0.06, VE + 0.15));

  // Cámara: media al inicio para ver las manos dibujando y acercamiento suave a la burbuja cuando se apaga
  const encX = p.recorrido([
    [F11.desde - 0.1, 540],
    [F11.en("just"), 542],
    [VE + 0.25, 550],
    [30.15, 550],
  ])(t);
  const encY = p.recorrido([
    [F11.desde - 0.1, 960],
    [F11.en("just"), 952],
    [VE + 0.25, 935],
    [30.15, 935],
  ])(t);
  const zoom = p.recorrido([
    [F11.desde - 0.1, 1.0],
    [F11.en("just"), 1.02],
    [VE + 0.25, 1.07],
    [30.15, 1.07],
  ])(t);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // 1. Mismo salón de día, con el sofá más al fondo para profundidad
    salonFondo(c, t, { suelo: 1560, luz: 0.95 });
    sofa(c, 520, 1525, 620, { conCojin: true });

    // 2. Posición de manos: siguen los dos lados de la manzana, la derecha rodea hasta señalar el tallo y al final caen
    const ptI = ptCubico(IZQ_CUBICA, uTrace);
    const ptD = ptCubico(DER_CUBICA, uTrace);

    const rSubeX = p.recorrido([
      [F11.desde, 420],
      [DESCRIBE - 0.05, 335],
      [DESCRIBE + 0.18, 510],
      [TALLO + 0.12, 426],
      [F11.en("just"), 445],
      [VE + 0.2, 505],
    ])(t);
    const rSubeY = p.recorrido([
      [F11.desde, 1125],
      [DESCRIBE - 0.05, 1480],
      [DESCRIBE + 0.18, 1290],
      [TALLO + 0.12, 1110],
      [F11.en("just"), 1165],
      [VE + 0.2, 1385],
    ])(t);

    const manoI =
      t < DESCRIBE + 0.05
        ? ptI
        : [p.mezcla(ptI[0], 118, uBaja), p.mezcla(ptI[1], 1385, uBaja)];
    const manoD = t < DESCRIBE - 0.05 ? ptD : [rSubeX, rSubeY];

    const cara = t < NUNCA - 0.08 ? "listo" : "triste";
    const mira = t < TALLO ? 0.25 : 0.72;
    const miraY = t < ROJO ? 0.35 : -0.35;

    sombra(c, TEO_X, TEO_SUELO - 30, 190);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: TEO_X,
        suelo: TEO_SUELO,
        alto: TEO_ALTO,
        quien: TEO,
        pose: "quieto",
        cara,
        mira,
        miraY,
        t,
        habla: t < NUNCA - 0.1,
        manoI,
        manoD,
      })
    );

    // 3. Contorno punteado de la manzana que Teo traza en el aire (se disuelve al llegar a «never»)
    const opLinea = 1 - uApaga;
    if (opLinea > 0.02) {
      const colCuerpo = p.mezclaColor("#ffffff", "#ff6b6b", p.llega(p.rango(t, ROJO - 0.05, ROJO + 0.2)));
      const colTallo = p.mezclaColor("#ffffff", "#4de0a0", p.llega(p.rango(t, TALLO - 0.1, TALLO + 0.15)));
      c.save();
      c.globalAlpha *= opLinea;
      c.lineCap = "round";
      c.setLineDash([20, 16]);
      c.lineDashOffset = -t * 36;

      // Halo oscuro detrás para contraste máximo sobre la camisa y la pared
      c.lineWidth = 18;
      c.strokeStyle = p.alfa(e.color.contorno, 0.75);
      trazaSegmento(c, IZQ_CUBICA, uTrace);
      trazaSegmento(c, DER_CUBICA, uTrace);
      if (uStem > 0.02) trazaSegmento(c, TALLO_CURVA, uStem, 12);

      // Trazo brillante de color
      c.lineWidth = 9;
      c.strokeStyle = colCuerpo;
      trazaSegmento(c, IZQ_CUBICA, uTrace);
      trazaSegmento(c, DER_CUBICA, uTrace);

      // Cierre suave superior e inferior
      if (uTrace > 0.12) {
        c.beginPath();
        c.moveTo(190, 1125);
        c.quadraticCurveTo(255, 1110, 305, 1190);
        c.quadraticCurveTo(355, 1110, 420, 1125);
        c.stroke();
      }
      if (uTrace > 0.9) {
        c.beginPath();
        c.moveTo(275, 1480);
        c.quadraticCurveTo(305, 1456, 335, 1480);
        c.stroke();
      }
      if (uStem > 0.02) {
        c.strokeStyle = colTallo;
        trazaSegmento(c, TALLO_CURVA, uStem, 12);
      }
      c.setLineDash([]);

      // Chispitas brillantes en las puntas de los dedos mientras traza
      if (t < DESCRIBE + 0.05) {
        for (const [px, py] of [ptI, ptD]) {
          e.bola(c, px, py, 14 + 4 * Math.sin(t * 14), "#fff6a8", { plano: true, grosor: 4 });
        }
      }
      c.restore();
    }

    // 4. Burbuja oscura: solo aparecen palabras ("RED", "STEM") y luego se apaga a negro absoluto
    const bx = 775;
    const by = 735;
    const rx = 198 + 14 * p.latido(t, ROJO + 0.05, 0.2) + 12 * p.latido(t, TALLO + 0.05, 0.2);
    const ry = 152 + 10 * p.latido(t, ROJO + 0.05, 0.2) + 10 * p.latido(t, TALLO + 0.05, 0.2);
    const osc = p.mezcla(0.86, 1.0, uApaga);

    // Onda de apagado al decir «never»
    const uOnda = p.rango(t, NUNCA - 0.06, NUNCA + 0.42);
    if (uOnda > 0.01 && uOnda < 0.99) {
      c.save();
      c.strokeStyle = p.alfa("#14122b", 0.72 * (1 - uOnda));
      c.lineWidth = Math.max(4, 18 * (1 - uOnda));
      p.circulo(c, bx, by, Math.max(10, 210 * (1 - 0.55 * uOnda)));
      c.stroke();
      c.restore();
    }

    burbuja(c, bx, by, rx, ry, t, {
      oscuro: osc,
      cola: [TEO_X + 165, 965],
      tiembla: 0.4 * p.latido(t, NUNCA + 0.04, 0.22),
      dentro: (g) => {
        const opTexto = 1 - p.llega(p.rango(t, NUNCA - 0.08, NUNCA + 0.22));
        if (opTexto <= 0.02) return;

        g.save();
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.lineJoin = "round";

        // Palabra «RED» en «red» (sin imagen)
        if (t >= ROJO - 0.06) {
          const sRed = p.rebota(p.rango(t, ROJO - 0.06, ROJO + 0.18));
          g.save();
          g.globalAlpha *= opTexto;
          g.translate(0, t >= TALLO - 0.08 ? -42 : 0);
          g.scale(sRed, sRed);
          g.font = e.letra("fuerte", 90);
          g.lineWidth = 10;
          g.strokeStyle = "#0b0a1a";
          g.strokeText("RED", 0, 0);
          g.fillStyle = "#ff6b6b";
          g.fillText("RED", 0, 0);
          g.restore();
        }

        // Palabra «STEM» en «stem» (sin imagen)
        if (t >= TALLO - 0.08) {
          const sStem = p.rebota(p.rango(t, TALLO - 0.08, TALLO + 0.16));
          g.save();
          g.globalAlpha *= opTexto;
          g.translate(0, 48);
          g.scale(sStem, sStem);
          g.font = e.letra("fuerte", 78);
          g.lineWidth = 10;
          g.strokeStyle = "#0b0a1a";
          g.strokeText("STEM", 0, 0);
          g.fillStyle = "#4de0a0";
          g.fillText("STEM", 0, 0);
          g.restore();
        }
        g.restore();
      },
    });
  });
}
