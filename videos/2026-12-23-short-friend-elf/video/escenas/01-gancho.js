// «Your short friend doesn't get Christmas off.» Sala festiva: Bruno señala a Toby (bajito, abrigo oscuro y gafas)
// mientras caen nieve y cajas de regalo alrededor; en «Christmas» cae una caja gigante sin que Toby pestañee.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  TOBY_ABRIGO,
  COLORES_REGALO,
  arbolNavidad,
  destello,
  gafasSol,
  guirnalda,
  nieve,
  regalo,
  sombra,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const CAJA1 = 0.28;
export const CAJA2 = 0.56;
export const CAJA3 = 0.88;
export const CAJA4 = 1.18;
export const CHRISTMAS = F.en("christmas");
export const OFF = F.en("off");

const CAJAS_LADO = [
  // [x, sueloBase, w, h, tIni, tCae, colorIdx, angFinal]
  [500, 1618, 138, 118, -0.35, CAJA1, 1, -0.05],
  [850, 1620, 148, 128, -0.1, CAJA2, 2, 0.06],
  [500, 1502, 108, 94, 0.34, CAJA3, 3, 0.07],
  [850, 1496, 114, 98, 0.68, CAJA4, 4, -0.06],
];

// Rebote suave al aterrizar un regalo (squash & stretch).
function reboteCaja(t, tCae) {
  const s = t - tCae;
  if (s < 0 || s > 0.36) return { sx: 1, sy: 1 };
  const k = Math.exp(-s * 12) * Math.cos(s * 26);
  return { sx: 1 + 0.16 * k, sy: Math.max(0.76, 1 - 0.16 * k) };
}

function dibujaCaja(c, x, y, w, h, col, cin, ang, sx, sy, brillo = 0, t = 0) {
  c.save();
  c.translate(x, y);
  c.scale(sx, sy);
  regalo(c, 0, 0, w, h, { color: col, cinta: cin, ang, brillo, etiqueta: w > 130, t });
  c.restore();
}

function salaFestiva(c, t) {
  // Pared crema con rayas suaves
  c.fillStyle = "#f5ead8";
  c.fillRect(-600, -400, 2300, 1900);
  c.fillStyle = "#ebdcc2";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 180, -200, 18, 1700);

  // Zócalo y arrimadero de madera clara
  c.fillStyle = "#d9ba93";
  c.fillRect(-600, 1345, 2300, 225);
  c.fillStyle = "#c89b6e";
  c.fillRect(-600, 1335, 2300, 20);
  for (let i = -3; i < 14; i++) {
    c.fillStyle = "#cca47a";
    c.fillRect(-560 + i * 150, 1380, 110, 135);
  }

  // Ventana nevada encima de Toby (contrasta su poca altura con Bruno)
  const wx = 445, wy = 535, ww = 370, wh = 345;
  e.caja(c, wx - 16, wy - 16, ww + 32, wh + 32, 18, "#ffffff", { plano: true, grosor: 8 });
  c.save();
  p.rectRedondo(c, wx, wy, ww, wh, 10);
  c.clip();
  c.fillStyle = "#87cffc";
  c.fillRect(wx, wy, ww, wh);
  c.fillStyle = "#b8e4ff";
  c.fillRect(wx, wy + 170, ww, 180);
  // Montes nevados al fondo
  c.fillStyle = "#f4faff";
  c.beginPath();
  c.ellipse(wx + 90, wy + wh, 180, 95, 0, Math.PI, 0);
  c.ellipse(wx + 290, wy + wh, 190, 120, 0, Math.PI, 0);
  c.fill();
  // Pino nevado lejano
  p.poligono(c, [[wx + 275, wy + 250], [wx + 310, wy + 175], [wx + 345, wy + 250]]);
  c.fillStyle = "#2b7a58";
  c.fill();
  // Nieve exterior
  nieve(c, t * 0.85, { n: 28, viento: 18, vel: 95, x0: wx, x1: wx + ww, y0: wy - 20, y1: wy + wh + 20, tam: 0.65 });
  c.restore();
  // Cruceta y alféizar de la ventana
  c.fillStyle = "#ffffff";
  c.fillRect(wx + ww / 2 - 8, wy, 16, wh);
  c.fillRect(wx, wy + wh / 2 - 8, ww, 16);
  e.caja(c, wx - 28, wy + wh + 8, ww + 56, 26, 10, "#ffffff", { plano: true, grosor: 6 });

  // Cortinas rojas suaves a los lados de la ventana
  for (const l of [0, 1]) {
    const cx = l ? wx + ww + 12 : wx - 12, s = l ? 1 : -1;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(cx, wy - 26);
      g.lineTo(cx + s * 64, wy - 26);
      g.quadraticCurveTo(cx + s * (58 + 5 * Math.sin(t * 2 + l)), wy + 155, cx + s * 28, wy + wh + 18);
      g.lineTo(cx, wy + wh + 18);
      g.closePath();
    }, "#d9444c", { grosor: 6, sombraEn: 8 });
  }

  // Cuadro festivo a la izquierda (detrás del hombro de Bruno)
  e.caja(c, 58, 700, 175, 195, 14, "#9c6443", { plano: true, grosor: 6 });
  c.fillStyle = "#e8f6ff";
  c.fillRect(74, 716, 143, 163);
  p.estrella(c, 145, 795, 6, 42, 16);
  c.fillStyle = "#62b5f2";
  c.fill();

  // Suelo de madera cálida y alfombra roja
  c.fillStyle = "#e3a56d";
  c.fillRect(-600, 1560, 2300, 800);
  c.fillStyle = "#cd8d56";
  for (let i = -3; i < 10; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 230, 1560],
      [540 + (i - 3) * 230 + 12, 1560],
      [540 + (i - 3) * 410 + 18, 2350],
      [540 + (i - 3) * 410, 2350],
    ]);
    c.fill();
  }
  e.pieza(c, (g) => p.ovalo(g, 520, 1645, 490, 118), "#d9444c", { grosor: 8, plano: true });
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 8;
  p.ovalo(c, 520, 1645, 448, 96);
  c.stroke();

  // Árbol de Navidad a la derecha (borde decorativo sin tapar a Toby)
  arbolNavidad(c, 965, 1605, 860, t);

  // Guirnalda superior bajo la franja de los subtítulos
  guirnalda(c, -40, 512, 1120, 512, t, { comba: 36, n: 10, tam: 0.92 });
}

export function pinta(c, t) {
  const shake1 = p.latido(t, CAJA1 + 0.04, 0.09) * 10;
  const shakeBig = p.latido(t, CHRISTMAS + 0.05, 0.13) * 24;
  const shake = shake1 + shakeBig;
  const zoom = p.recorrido([
    [0, 1.07],
    [0.45, 1.0],
    [CHRISTMAS, 1.01],
    [CHRISTMAS + 0.35, 1.05],
    [2.65, 1.05],
  ])(t);

  p.pantalla(c, { x: 540 + shake * Math.sin(t * 95), y: 1020 + shake * 0.6 * Math.cos(t * 82), zoom }, () => {
    salaFestiva(c, t);

    // Sombras de las personas y las pilas laterales
    sombra(c, 285, 1636, 175);
    sombra(c, 675, 1636, 150);
    sombra(c, 500, 1622, 85 * p.llega(p.rango(t, CAJA1 - 0.18, CAJA1)));
    sombra(c, 850, 1624, 92 * p.llega(p.rango(t, CAJA2 - 0.18, CAJA2)));

    // Cajas laterales cayendo desde el fotograma 0 y apilándose
    for (const [cx, baseY, w, h, tIni, tCae, colIdx, angF] of CAJAS_LADO) {
      if (t < tIni) continue;
      const u = p.rango(t, tIni, tCae);
      const y = p.entre(t, tIni, tCae, 440, baseY, p.parte);
      const ang = u < 1 ? angF * 3.5 * (1 - u) + 0.16 * Math.sin(t * 8 + cx) : angF;
      const { sx, sy } = reboteCaja(t, tCae);
      const [col, cin] = COLORES_REGALO[colIdx];
      e.objeto(c, (g) => dibujaCaja(g, cx, y, w, h, col, cin, ang, sx, sy, u >= 1 ? 0.5 : 0, t));
    }

    // Toby (bajito, abrigo oscuro, gafas de sol negras, imperturbable)
    const miraT = p.mezcla(-0.15, 0, p.rango(t, 0, 0.5));
    const brilloGafas = p.rango(t, CHRISTMAS + 0.08, CHRISTMAS + 0.55);
    e.objeto(c, (g) => {
      const r = p.persona(g, e, {
        x: 675,
        suelo: 1630,
        alto: 710,
        quien: TOBY_ABRIGO,
        pose: "jarras",
        cara: "normal",
        mira: miraT,
        miraY: 0,
        t,
      });
      gafasSol(g, r, { mira: miraT, brillo: brilloGafas });
    });

    // Bruno (alto, mira a cámara y señala directamente a Toby)
    const pulsaMano = 10 * Math.sin(t * 6) * (1 - p.rango(t, 2.5, 2.8));
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 285,
        suelo: 1630,
        alto: 1055,
        quien: BRUNO,
        pose: "senala",
        cara: t > CHRISTMAS && t < 2.55 ? "feliz" : "listo",
        mira: 0.35,
        miraY: 0.1,
        manoD: [525 + pulsaMano, 1145 - Math.abs(pulsaMano) * 0.4],
        t,
      })
    );

    // En «Christmas» (1.62 s): caja gigante rojo-dorada cayendo en frente de Toby sin que él cambie la cara
    const tBigIni = CHRISTMAS - 0.32;
    if (t > tBigIni) {
      const u = p.rango(t, tBigIni, CHRISTMAS);
      const bx = p.entre(t, tBigIni, CHRISTMAS, 800, 675, p.parte);
      const by = p.entre(t, tBigIni, CHRISTMAS, 490, 1658, p.parte);
      const ang = u < 1 ? 0.25 * (1 - u) : -0.025;
      const { sx, sy } = reboteCaja(t, CHRISTMAS);
      sombra(c, 675, 1662, 128 * p.llega(u));
      e.objeto(c, (g) =>
        dibujaCaja(g, bx, by, 224, 178, "#e04848", "#ffc93c", ang, sx, sy, u >= 1 ? 0.95 : 0.2, t)
      );

      // Nube de nieve y destellos al golpear el suelo
      const puff = p.rango(t, CHRISTMAS, CHRISTMAS + 0.48);
      if (puff > 0 && puff < 1) {
        c.save();
        c.globalAlpha = 1 - puff;
        for (let i = -3; i <= 3; i++) {
          if (i === 0) continue;
          const px = 675 + i * (40 + puff * 48);
          const py = 1650 - puff * (42 + Math.abs(i) * 10);
          p.circulo(c, px, py, Math.max(4, 24 * (1 - puff * 0.55)));
          c.fillStyle = "#ffffff";
          c.fill();
        }
        c.restore();
      }
      if (t >= CHRISTMAS && t < 2.55) {
        const dp = 1 - p.rango(t, CHRISTMAS + 0.55, 2.55);
        destello(c, 545, 1510, 32 * dp, "#fff6b8", t * 1.4, dp);
        destello(c, 810, 1525, 26 * dp, "#ffffff", -t * 1.2, dp);
      }
    }

    // Nieve cayendo de continuo sobre la escena (y columna más espesa sobre Toby)
    nieve(c, t, { n: 48, viento: 18, vel: 130, y0: 470, y1: 1740, x0: 40, x1: 1040, tam: 0.95, borde: true });
    nieve(c, t + 1.7, { n: 22, viento: 8, vel: 165, y0: 480, y1: 1380, x0: 550, x1: 800, tam: 1.08, borde: true });
  });
}
