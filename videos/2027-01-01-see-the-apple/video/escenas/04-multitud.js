// «In one 2022 study, 0.8 percent of people saw nothing at all.»
// Una multitud enorme de siluetas grises en la calle; un foco escanea a la gente y enciende a una sola con su burbuja negra y el rótulo 0.8%.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, burbuja, calle, manzana, silueta, sombra } from "../comun.js";

export const empieza = "in@6";
const F6 = voz.frase(6);

export const ESTUDIO = F6.en("2022");
export const PORCIENTO = F6.en("percent");
export const ENCIENDE = PORCIENTO - 0.4; // coincide con 0.8@12.18 sin depender del punto decimal
export const NADA = F6.en("nothing");

// Trazado de silueta idéntico a comun.js para dibujar decenas de figuras por fila dentro de un solo e.objeto (rápido)
function trazaSilueta(g, x, suelo, h) {
  const hy = suelo - 0.74 * h;
  const rx = 0.195 * h;
  const ry = 0.185 * h;
  g.beginPath();
  g.moveTo(x, hy - ry);
  g.bezierCurveTo(x + rx * 0.78, hy - ry, x + rx, hy - ry * 0.45, x + rx, hy + ry * 0.05);
  g.bezierCurveTo(x + rx, hy + ry * 0.62, x + rx * 0.66, hy + ry, x + 0.068 * h, suelo - 0.54 * h);
  g.quadraticCurveTo(x + 0.155 * h, suelo - 0.52 * h, x + 0.175 * h, suelo - 0.41 * h);
  g.lineTo(x + 0.19 * h, suelo - 0.27 * h);
  g.quadraticCurveTo(x + 0.185 * h, suelo - 0.225 * h, x + 0.14 * h, suelo - 0.23 * h);
  g.lineTo(x + 0.125 * h, suelo - 0.37 * h);
  g.lineTo(x + 0.11 * h, suelo - 0.24 * h);
  g.lineTo(x + 0.118 * h, suelo - 0.03 * h);
  g.quadraticCurveTo(x + 0.118 * h, suelo, x + 0.075 * h, suelo);
  g.lineTo(x + 0.032 * h, suelo);
  g.quadraticCurveTo(x + 0.015 * h, suelo, x + 0.015 * h, suelo - 0.04 * h);
  g.lineTo(x + 0.015 * h, suelo - 0.19 * h);
  g.lineTo(x - 0.015 * h, suelo - 0.19 * h);
  g.lineTo(x - 0.015 * h, suelo - 0.04 * h);
  g.quadraticCurveTo(x - 0.015 * h, suelo, x - 0.032 * h, suelo);
  g.lineTo(x - 0.075 * h, suelo);
  g.quadraticCurveTo(x - 0.118 * h, suelo, x - 0.118 * h, suelo - 0.03 * h);
  g.lineTo(x - 0.11 * h, suelo - 0.24 * h);
  g.lineTo(x - 0.125 * h, suelo - 0.37 * h);
  g.lineTo(x - 0.14 * h, suelo - 0.23 * h);
  g.quadraticCurveTo(x - 0.185 * h, suelo - 0.225 * h, x - 0.19 * h, suelo - 0.27 * h);
  g.lineTo(x - 0.175 * h, suelo - 0.41 * h);
  g.quadraticCurveTo(x - 0.155 * h, suelo - 0.52 * h, x - 0.068 * h, suelo - 0.54 * h);
  g.bezierCurveTo(x - rx * 0.66, hy + ry, x - rx, hy + ry * 0.62, x - rx, hy + ry * 0.05);
  g.bezierCurveTo(x - rx, hy - ry * 0.45, x - rx * 0.78, hy - ry, x, hy - ry);
  g.closePath();
}

const az = p.azar("multitud-filas");
const FILAS = [
  { n: 9, suelo: 1430, alto: 320, col: "#7c869c", hueco: false },
  { n: 8, suelo: 1530, alto: 390, col: "#8892a8", hueco: false },
  { n: 7, suelo: 1665, alto: 495, col: "#939cb0", hueco: true },
  { n: 6, suelo: 1805, alto: 565, col: "#a0a9bd", hueco: true },
].map((f, idx) => {
  const gente = [];
  for (let i = 0; i < f.n; i++) {
    const x = 60 + (960 * (i + 0.5 + (idx % 2 ? 0.18 : -0.18))) / f.n + az.entre(-18, 18);
    if (f.hueco && Math.abs(x - 540) < 125) continue;
    gente.push({
      x,
      suelo: f.suelo + az.entre(-10, 12),
      alto: f.alto * az.entre(0.95, 1.05),
      fase: az.entre(0, 6.28),
    });
  }
  return { ...f, gente };
});

// Mini manzanas blancas que brotan momentáneamente en la multitud mientras se analiza el estudio
const MUESTRAS = [
  { x: 205, y: 1005, t0: 10.95 },
  { x: 865, y: 975, t0: 11.2 },
  { x: 350, y: 955, t0: 11.55 },
  { x: 735, y: 1020, t0: 11.78 },
];

export function pinta(c, t) {
  const enc = p.suaviza(p.rango(t, ENCIENDE - 0.08, ENCIENDE + 0.28));
  const nadaU = p.llega(p.rango(t, NADA - 0.05, NADA + 0.35));
  const zoom = p.recorrido([
    [F6.desde - 0.1, 1.0],
    [ENCIENDE - 0.1, 1.04],
    [ENCIENDE + 0.45, 1.24],
    [NADA + 0.25, 1.28],
    [14.39, 1.28],
  ])(t);

  const encY = p.recorrido([
    [F6.desde - 0.1, 980],
    [ENCIENDE - 0.1, 995],
    [NADA + 0.25, 1020],
    [14.39, 1020],
  ])(t);

  p.pantalla(c, { x: 540, y: encY, zoom }, () => {
    calle(c, t, { suelo: 1470 });

    // Las tres filas lejanas de la multitud (rápidas: un e.objeto por fila)
    for (const fila of FILAS.slice(0, 3)) {
      const col = [fila.col, p.oscurece(fila.col, 0.16)];
      e.objeto(c, (g) => {
        const gr = Math.max(2.5, Math.min(5.5, fila.alto * 0.008));
        for (const s of fila.gente) {
          const sway = 4 * Math.sin(t * 2.6 + s.fase);
          e.pieza(g, (q) => trazaSilueta(q, s.x + sway, s.suelo, s.alto), col, {
            grosor: gr,
            sombraEn: Math.max(3, s.alto * 0.015),
          });
        }
      });
    }

    // Pequeñas burbujas con manzana roja sobre los demás durante el escaneo del estudio
    if (t < ENCIENDE + 0.25) {
      for (const m of MUESTRAS) {
        const op = p.visible(t, m.t0, ENCIENDE + 0.18, 0.14);
        if (op <= 0.02) continue;
        const sc = p.rebota(p.rango(t, m.t0, m.t0 + 0.22));
        burbuja(c, m.x, m.y, 58, 48, t, {
          oscuro: 0,
          cola: [m.x, m.y + 82],
          escala: sc,
          opacidad: op,
          sinSombra: true,
          dentro: (k) => manzana(k, 0, 4, 24, { sinSombra: true }),
        });
      }
    }

    // Fila delantera alrededor del centro (sin tapar a Teo)
    const fila0 = FILAS[3];
    const col0 = [fila0.col, p.oscurece(fila0.col, 0.16)];
    e.objeto(c, (g) => {
      const gr = Math.max(3, Math.min(6, fila0.alto * 0.008));
      for (const s of fila0.gente) {
        const sway = 5 * Math.sin(t * 2.4 + s.fase);
        e.pieza(g, (q) => trazaSilueta(q, s.x + sway, s.suelo, s.alto), col0, {
          grosor: gr,
          sombraEn: Math.max(3, fila0.alto * 0.015),
        });
      }
    });

    // Velo sutil que apaga la multitud cuando la cámara selecciona a uno solo
    if (enc > 0.02) {
      c.save();
      c.fillStyle = p.alfa("#1e2040", 0.42 * enc);
      c.fillRect(-400, -200, 2000, 2400);
      c.restore();
    }

    // Haz de foco que barre de izquierda a derecha y se clava en el protagonista central
    const scanX =
      t < ENCIENDE
        ? 540 + 360 * Math.sin((t - F6.desde) * 4.4)
        : 540;
    const beamOp = t < ENCIENDE ? 0.25 : 0.34;
    c.save();
    const beam = c.createLinearGradient(0, 500, 0, 1700);
    beam.addColorStop(0, p.alfa("#fff2a6", beamOp));
    beam.addColorStop(1, p.alfa("#fff2a6", 0.05));
    c.fillStyle = beam;
    p.poligono(c, [
      [scanX - 60, 480],
      [scanX + 60, 480],
      [scanX + 185, 1740],
      [scanX - 185, 1740],
    ]);
    c.fill();
    c.restore();

    // Protagonista central: pasa de silueta gris a Teo, asustado en «nothing»
    sombra(c, 540, 1676, 128);
    silueta(c, 540, 1670, 560, {
      color: "#8f98ae",
      encendida: enc,
      quien: TEO,
      pose: t < NADA ? "quieto" : ["quieto", "cabeza", p.suaviza(p.rango(t, NADA - 0.05, NADA + 0.28))],
      cara: t < NADA ? "susto" : "grito",
      mira: 0,
      t,
    });

    // Burbuja negra que brota en «0.8» y se traga un destello creciendo en «nothing»
    if (enc > 0.02) {
      const bScale = p.rebota(p.rango(t, ENCIENDE, ENCIENDE + 0.26));
      const rx = 114 + 50 * nadaU;
      const ry = 90 + 36 * nadaU;
      const by = 954;
      const tiem = 0.85 * p.latido(t, NADA + 0.08, 0.24);

      if (t > NADA - 0.05) {
        const ring = p.rango(t, NADA - 0.05, NADA + 0.45);
        if (ring > 0.01 && ring < 0.99) {
          c.save();
          c.strokeStyle = p.alfa("#ffffff", 0.78 * (1 - ring));
          c.lineWidth = Math.max(3, 18 * (1 - ring));
          p.circulo(c, 540, by, Math.max(10, 220 * (1 - 0.55 * ring)));
          c.stroke();
          c.restore();
        }
      }

      burbuja(c, 540, by, rx, ry, t, {
        oscuro: 1,
        cola: [540, 1115],
        tiembla: tiem,
        escala: Math.max(0.05, bScale),
      });
    }
  });

  // Etiqueta breve «2022 STUDY» antes del resultado
  const opEst = p.visible(t, ESTUDIO, ENCIENDE - 0.06, 0.14);
  if (opEst > 0.02) {
    const s = p.rebota(p.rango(t, ESTUDIO, ESTUDIO + 0.2));
    c.save();
    c.translate(540, 610);
    c.scale(s, s);
    e.cifra(c, 0, 0, "2022 STUDY", { tam: 76, papel: "claro", opacidad: opEst });
    c.restore();
  }

  // Cifra «0.8%» encima de la burbuja negra en pantalla (debajo de subtítulos 330-510)
  if (t > PORCIENTO - 0.05) {
    const s = p.rebota(p.rango(t, PORCIENTO - 0.05, PORCIENTO + 0.22));
    c.save();
    c.translate(540, 605);
    c.scale(s, s);
    e.cifra(c, 0, 0, "0.8%", { tam: 108, papel: "acento" });
    c.restore();
  }
}
