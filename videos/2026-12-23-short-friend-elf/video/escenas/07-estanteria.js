// «Step three, ask about the top shelf. They cannot reach it, yet know every single box up there by heart.»
// Pasillo lavanda con estantería altísima: Bruno señala arriba, Toby salta sin llegar y luego recita de memoria las 4 cajas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TOBY, destello, estanteria, placaPaso, sombra } from "../comun.js";

export const empieza = "step@7";
const F7 = voz.frase(7);
const F8 = voz.frase(8);
export const STEP3 = F7.en("step");
export const TOP = F7.en("top");
export const SALTO = F8.en("reach");
export const B0 = F8.en("every");
export const B1 = F8.en("single");
export const B2 = F8.en("box");
export const B3 = F8.en("there");
export const HEART = F8.en("heart");

const BURBUJAS = [
  [622, 912, B0],
  [808, 912, B1],
  [622, 1052, B2],
  [808, 1052, B3],
];

function pasilloFondo(c) {
  // Pared lavanda suave con rayas
  c.fillStyle = "#8a84b8";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#7e78ac";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 185, -200, 18, 1750);

  // Zócalo crema inferior
  c.fillStyle = "#f0eaf7";
  c.fillRect(-600, 1345, 2300, 265);
  c.fillStyle = "#ffffff";
  c.fillRect(-600, 1332, 2300, 20);

  // Puerta estrecha al fondo izquierdo (da profundidad al pasillo)
  e.caja(c, -30, 740, 128, 865, 10, "#6d5082", { plano: true, grosor: 7 });
  e.caja(c, -10, 780, 88, 290, 8, "#826299", { plano: true, grosor: 5 });
  e.caja(c, -10, 1110, 88, 320, 8, "#826299", { plano: true, grosor: 5 });
  e.bola(c, 74, 1150, 11, "#ffc93c", { plano: true, grosor: 4 });

  // Suelo de madera cálida y alfombra de pasillo
  c.fillStyle = "#d99d68";
  c.fillRect(-600, 1600, 2300, 850);
  c.fillStyle = "#c48854";
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 230, 1600],
      [540 + (i - 3) * 230 + 12, 1600],
      [540 + (i - 3) * 410 + 18, 2380],
      [540 + (i - 3) * 410, 2380],
    ]);
    c.fill();
  }
  e.pieza(c, (g) => p.rectRedondo(g, -40, 1630, 1160, 74, 24), "#c74452", { grosor: 7, plano: true });
}

// 4 juguetes reconocibles dentro de las burbujas de memoria
function dibujaTren(c, x, y, r) {
  c.fillStyle = "#ff5c5c";
  p.rectRedondo(c, x - r * 0.56, y - r * 0.14, r * 1.12, r * 0.44, 8);
  c.fill();
  c.fillStyle = "#3aa0ff";
  p.rectRedondo(c, x - r * 0.56, y - r * 0.52, r * 0.48, r * 0.44, 6);
  c.fill();
  c.fillStyle = "#2b2f4a";
  p.rectRedondo(c, x + r * 0.24, y - r * 0.44, r * 0.22, r * 0.34, 4);
  c.fill();
  for (const wx of [-0.34, 0.04, 0.34]) {
    p.circulo(c, x + wx * r, y + r * 0.34, r * 0.16);
    c.fillStyle = "#ffc93c";
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = e.color.contorno;
    c.stroke();
  }
}

function dibujaOsito(c, x, y, r) {
  for (const s of [-1, 1]) {
    p.circulo(c, x + s * r * 0.36, y - r * 0.36, r * 0.22);
    c.fillStyle = "#a66c3e";
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = e.color.contorno;
    c.stroke();
  }
  p.circulo(c, x, y, r * 0.52);
  c.fillStyle = "#b57a49";
  c.fill();
  c.lineWidth = 4;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  p.ovalo(c, x, y + r * 0.14, r * 0.26, r * 0.2);
  c.fillStyle = "#e8c4a0";
  c.fill();
  for (const s of [-1, 1]) {
    p.circulo(c, x + s * r * 0.18, y - r * 0.1, 4.5);
    c.fillStyle = e.color.contorno;
    c.fill();
  }
  p.circulo(c, x, y + r * 0.08, 6);
  c.fill();
}

function dibujaRobot(c, x, y, r) {
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(x, y - r * 0.38);
  c.lineTo(x, y - r * 0.62);
  c.stroke();
  p.circulo(c, x, y - r * 0.66, 7);
  c.fillStyle = "#ff5c5c";
  c.fill();
  p.rectRedondo(c, x - r * 0.44, y - r * 0.4, r * 0.88, r * 0.72, 10);
  c.fillStyle = "#3aa0ff";
  c.fill();
  c.stroke();
  for (const s of [-1, 1]) {
    p.circulo(c, x + s * r * 0.2, y - r * 0.08, 9);
    c.fillStyle = "#ffe066";
    c.fill();
  }
  c.fillStyle = "#ffffff";
  p.rectRedondo(c, x - r * 0.24, y + r * 0.12, r * 0.48, r * 0.12, 4);
  c.fill();
}

function dibujaPatin(c, x, y, r) {
  c.fillStyle = "#37c98b";
  p.poligono(c, [
    [x - r * 0.36, y - r * 0.48],
    [x + r * 0.02, y - r * 0.48],
    [x + r * 0.06, y - r * 0.02],
    [x + r * 0.48, y + r * 0.1],
    [x + r * 0.48, y + r * 0.3],
    [x - r * 0.38, y + r * 0.3],
  ]);
  c.fill();
  c.lineWidth = 4;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.strokeStyle = "#c3cbdc";
  c.lineWidth = 7;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x - r * 0.42, y + r * 0.46);
  c.lineTo(x + r * 0.44, y + r * 0.46);
  c.quadraticCurveTo(x + r * 0.56, y + r * 0.46, x + r * 0.56, y + r * 0.32);
  c.stroke();
}

const ICONOS = [dibujaTren, dibujaOsito, dibujaRobot, dibujaPatin];

export function pinta(c, t) {
  const camX = p.recorrido([
    [F7.desde, 540],
    [TOP, 565],
    [F8.desde, 575],
    [SALTO, 595],
    [B0, 600],
    [F8.hasta - 0.2, 600],
  ])(t);
  const camY = p.recorrido([
    [F7.desde, 1020],
    [TOP, 945],
    [F8.desde, 1045],
    [SALTO, 1110],
    [B0, 965],
    [F8.hasta - 0.2, 965],
  ])(t);
  const zoom = p.recorrido([
    [F7.desde, 1.0],
    [TOP, 1.08],
    [F8.desde, 1.12],
    [SALTO, 1.15],
    [B0, 1.06],
    [F8.hasta - 0.2, 1.06],
  ])(t);

  // Salto cómico de Toby en «cannot reach» (sin llegar ni a mitad de la estantería)
  const saltoU = p.rango(t, SALTO - 0.38, SALTO + 0.34);
  const saltoY = 175 * Math.sin(saltoU * Math.PI);
  const cajasBrillo = BURBUJAS.map(([, , tb]) => p.llega(p.rango(t, tb - 0.06, tb + 0.25)));

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    pasilloFondo(c);

    // Estantería altísima hasta el techo (x: 480..940, top: 550)
    sombra(c, 710, 1638, 250, 26, 0.26);
    const coords = estanteria(c, 710, 1630, 460, 1080, { cajasBrillo, t });

    // Bruno: señala la balda superior en frase 7 y se queda mirando sonriente en frase 8
    const bx = p.entre(t, F8.desde - 0.1, F8.desde + 0.35, 195, 165);
    const bajaBrazo = p.suaviza(p.rango(t, F8.desde, F8.desde + 0.4));
    sombra(c, bx, 1648, 145, 28, 0.24);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: bx,
        suelo: 1645,
        alto: 1050,
        quien: BRUNO,
        pose: bajaBrazo < 0.5 ? "senala" : ["senala", "jarras", bajaBrazo],
        cara: t < F8.desde ? "normal" : t < B0 ? "listo" : "susto",
        mira: 0.9,
        miraY: t < F8.desde ? -0.35 : 0.25,
        ...(bajaBrazo < 0.95 ? { manoD: [p.mezcla(455, bx + 115, bajaBrazo), p.mezcla(880, 1340, bajaBrazo)] } : {}),
        t,
      })
    );

    // Toby: intenta alcanzar la balda saltando y luego cae triunfante en jarras
    const tx = p.entre(t, F8.desde - 0.1, SALTO, 385, 370);
    const enJarras = p.rango(t, SALTO + 0.32, F8.en("yet") + 0.1);
    const sueloT = 1645 - saltoY;
    sombra(c, tx, 1648, Math.max(46, 118 * (1 - saltoY / 420)), 22, 0.24);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: tx,
        suelo: sueloT,
        alto: 695,
        quien: TOBY,
        pose: t < F8.desde - 0.1
          ? "quieto"
          : t < SALTO + 0.34
          ? "arriba"
          : ["arriba", "jarras", enJarras],
        cara: t < F8.desde
          ? "normal"
          : t < SALTO + 0.34
          ? "dolor"
          : t < B0
          ? "listo"
          : "feliz",
        mira: t < B0 ? 0.85 : 0.25,
        miraY: t < SALTO + 0.34 ? -0.65 : -0.1,
        sudor: t > SALTO - 0.15 && t < SALTO + 0.4,
        t,
      })
    );

    // Polvo al aterrizar Toby del salto
    const land = p.rango(t, SALTO + 0.32, SALTO + 0.65);
    if (land > 0 && land < 1) {
      c.save();
      c.globalAlpha = 1 - land;
      for (const s of [-1, 1]) {
        p.circulo(c, tx + s * (58 + land * 55), 1638 - land * 18, Math.max(4, 22 * (1 - land * 0.6)));
        c.fillStyle = "#f4effa";
        c.fill();
      }
      c.restore();
    }

    // Conectores y burbujas con el contenido exacto de cada caja (2x2 sin solaparse)
    for (let i = 0; i < BURBUJAS.length; i++) {
      const [ux, uy, tb] = BURBUJAS[i];
      const k = p.rango(t, tb - 0.04, tb + 0.22);
      if (k <= 0.01) continue;
      const [cx, cy] = coords[i];

      // Línea punteada brillante conectando la caja superior con la burbuja
      c.save();
      c.setLineDash([12, 10]);
      c.strokeStyle = p.alfa("#ffe066", 0.9 * k);
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(cx, cy + 28);
      c.lineTo(p.mezcla(cx, ux, k), p.mezcla(cy + 28, uy - 52, k));
      c.stroke();
      c.setLineDash([]);
      c.restore();

      const sc = p.rebota(k);
      c.save();
      c.translate(ux, uy);
      c.scale(sc, sc);
      e.objeto(c, (g) => {
        e.pieza(g, (q) => p.circulo(q, 0, 0, 56), "#ffffff", { grosor: 7, sombraEn: 8 });
        ICONOS[i](g, 0, 2, 50);
      });
      c.restore();
    }

    // Corazón brillante sobre Toby en «by heart»
    if (t > HEART - 0.05) {
      const kh = p.rebota(p.rango(t, HEART - 0.05, HEART + 0.22));
      const hy = 865 - 12 * p.rango(t, HEART, 28.45);
      c.save();
      c.translate(tx, hy);
      c.scale(kh, kh);
      e.pieza(c, (g) => p.corazon(g, 0, 0, 74), "#ff3b4e", { grosor: 6, sombraEn: 6 });
      c.restore();
      destello(c, tx - 48, hy - 34, 24 * Math.min(1, kh), "#fff6b8", t * 1.3);
    }
  });

  // Placa STEP 3 fija en pantalla durante frase 7; se desvanece al entrar frase 8
  const opStep = p.visible(t, STEP3, F8.desde + 0.15, 0.2);
  if (opStep > 0.01) {
    placaPaso(c, 225, 600, 3, { scale: p.rebota(p.rango(t, STEP3, STEP3 + 0.24)), opacidad: opStep });
  }
}
