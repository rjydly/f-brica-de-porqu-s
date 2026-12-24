// «Step four, check that pointy green hat.»
// Recibidor amarillo: Bruno descuelga el gorro verde puntiagudo del perchero, lo apoya en la consola
// y lo inspecciona de cerca con una lupa gigante que amplía la punta y las costuras doradas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, destello, gorroElfo, guirnalda, lupa, placaPaso, sombra } from "../comun.js";

export const empieza = "step@9";
const F = voz.frase(9);
export const STEP4 = F.en("step");
export const DESCUELGA = F.en("four");
export const CHECK = F.en("check");
export const POINTY = F.en("pointy");
export const GREEN = F.en("green");
export const HAT = F.en("hat");

const PEG = { x: 720, y: 815 };
const MESA = { x: 525, y: 1320, w: 420 };
const LUPA_R = 132;
const LUPA_ANG = 2.52;
const LUPA_DIST = LUPA_R + 42 + LUPA_R * 0.65;

function paredRecibidor(c, t) {
  // Pared amarillo cálido con rayas sutiles (contraste claro tras el pasillo lavanda)
  c.fillStyle = "#f6d887";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#efd077";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 185, -200, 18, 1750);

  // Zócalo crema y moldura de madera
  c.fillStyle = "#fff5df";
  c.fillRect(-600, 1345, 2300, 260);
  c.fillStyle = "#e0c492";
  c.fillRect(-600, 1332, 2300, 22);

  // Suelo de madera cálida y felpudo verde
  c.fillStyle = "#d69862";
  c.fillRect(-600, 1600, 2300, 850);
  c.fillStyle = "#bc7f4d";
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 230, 1600],
      [540 + (i - 3) * 230 + 12, 1600],
      [540 + (i - 3) * 410 + 18, 2380],
      [540 + (i - 3) * 410, 2380],
    ]);
    c.fill();
  }
  e.pieza(c, (g) => p.rectRedondo(g, 390, 1645, 590, 88, 22), "#2ca877", { grosor: 7, plano: true });
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 6;
  p.rectRedondo(c, 412, 1663, 546, 52, 14);
  c.stroke();

  // Cuadro invernal discreto a la izquierda lejos de la cabeza de Bruno
  e.caja(c, 16, 860, 108, 150, 10, "#9c6443", { plano: true, grosor: 6 });
  c.fillStyle = "#bfe6ff";
  c.fillRect(28, 872, 84, 126);
  p.poligono(c, [[38, 972], [70, 912], [102, 972]]);
  c.fillStyle = "#1f8f5c";
  c.fill();

  // Perchero de pared con 3 ganchos dorados
  e.caja(c, 505, 768, 445, 56, 14, "#8a5a44", { grosor: 8 });
  for (const px of [580, PEG.x, 870]) {
    e.bola(c, px, PEG.y, 17, "#ffc93c", { grosor: 5, plano: true });
    c.strokeStyle = "#b8740a";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(px, PEG.y, 9, -2.4, -0.7);
    c.stroke();
  }

  // Bufanda roja de invierno en el gancho derecho (color opuesto al gorro verde)
  const sw = 8 * Math.sin(t * 2.2);
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(852, 818);
    g.quadraticCurveTo(848 + sw * 0.4, 960, 842 + sw, 1085);
    g.lineTo(892 + sw, 1085);
    g.quadraticCurveTo(894 + sw * 0.4, 960, 888, 818);
    g.closePath();
  }, "#e04848", { grosor: 6, sombraEn: 8 });
  c.fillStyle = "#ffc93c";
  c.fillRect(846 + sw * 0.8, 1030, 44, 16);

  // Consola / banco de madera del recibidor bajo el perchero
  sombra(c, 735, 1632, 235, 22, 0.22);
  e.caja(c, MESA.x + 28, MESA.y + 38, 34, 272, 8, "#7d4e32", { plano: true, grosor: 7 });
  e.caja(c, MESA.x + MESA.w - 62, MESA.y + 38, 34, 272, 8, "#7d4e32", { plano: true, grosor: 7 });
  e.caja(c, MESA.x, MESA.y, MESA.w, 48, 12, "#9c6443", { grosor: 8 });
  // Botas de nieve ordenadas bajo la consola
  for (const [bx, col] of [[615, "#35405a"], [710, "#35405a"], [805, "#e04848"]]) {
    e.pieza(c, (g) => p.rectRedondo(g, bx, 1545, 58, 72, 14), col, { grosor: 5, plano: true });
    e.pieza(c, (g) => p.rectRedondo(g, bx - 6, 1588, 74, 30, 12), col, { grosor: 5, plano: true });
  }

  // Guirnalda superior
  guirnalda(c, -40, 512, 1120, 512, t, { comba: 32, n: 9, tam: 0.85 });
}

function posGorro(t) {
  // 0: colgado en el gancho central -> 1: apoyado en la consola para examinarlo
  const bajaU = p.entre(t, DESCUELGA - 0.12, CHECK - 0.14, 0, 1, p.suaviza);
  const rebote = p.latido(t, CHECK - 0.1, 0.08);
  const sway = (1 - bajaU) * 0.05 * Math.sin(t * 3.1);
  return {
    x: p.mezcla(PEG.x, 725, bajaU),
    y: p.mezcla(1082, MESA.y + 4, bajaU) + 6 * rebote,
    w: p.mezcla(290, 360, bajaU),
    ang: sway - 0.14 * Math.sin(bajaU * Math.PI),
    dobla: p.mezcla(0.14, 0.46, bajaU) + 0.08 * rebote,
    pompon: 0.16 * p.latido(t, POINTY + 0.08, 0.12),
  };
}

export function pinta(c, t) {
  const gState = posGorro(t);
  const sacaLupa = p.llega(p.rango(t, CHECK - 0.25, CHECK + 0.18));
  const camZoom = p.recorrido([
    [F.desde, 1.0],
    [CHECK - 0.1, 1.02],
    [POINTY, 1.2],
    [HAT + 0.2, 1.22],
    [F.hasta - 0.1, 1.22],
  ])(t);
  const camX = p.recorrido([
    [F.desde, 540],
    [CHECK - 0.1, 555],
    [POINTY, 595],
    [HAT + 0.2, 595],
    [F.hasta - 0.1, 595],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 990],
    [CHECK - 0.1, 995],
    [POINTY, 1020],
    [HAT + 0.2, 1020],
    [F.hasta - 0.1, 1020],
  ])(t);

  // Posición de la lente recorriendo borde -> punta -> cono verde
  const lx = p.recorrido([
    [F.desde, 580],
    [CHECK, 695],
    [POINTY, 795],
    [GREEN, 735],
    [HAT + 0.2, 720],
  ])(t);
  const ly = p.recorrido([
    [F.desde, 1295],
    [CHECK, 1205],
    [POINTY, 1015],
    [GREEN, 1095],
    [HAT + 0.2, 1065],
  ])(t);

  const gripX = lx + Math.cos(LUPA_ANG) * LUPA_DIST;
  const gripY = ly + Math.sin(LUPA_ANG) * LUPA_DIST;
  const agarrando = p.rango(t, DESCUELGA - 0.22, CHECK - 0.2);
  const bajaGorro = p.rango(t, CHECK - 0.35, CHECK - 0.12);

  // Posición de manoD: descuelga el gorro y luego empuña la lupa
  let manoD;
  if (sacaLupa < 0.02) {
    const grabX = gState.x - gState.w * 0.42;
    const grabY = gState.y - 10;
    manoD = [
      p.mezcla(465, grabX, agarrando * (1 - bajaGorro) + 0.35 * bajaGorro),
      p.mezcla(1210, grabY, agarrando * (1 - bajaGorro) + 0.35 * bajaGorro),
    ];
  } else {
    manoD = [
      p.mezcla(515, gripX, sacaLupa),
      p.mezcla(1290, gripY, sacaLupa),
    ];
  }

  p.pantalla(c, { x: camX, y: camY, zoom: camZoom }, () => {
    paredRecibidor(c, t);

    // Sombra bajo el gorro cuando reposa en la consola
    const enMesa = p.rango(t, DESCUELGA + 0.25, CHECK - 0.1);
    if (enMesa > 0.05) sombra(c, gState.x, MESA.y + 8, gState.w * 0.46 * enMesa, 18, 0.25);

    // Gorro verde puntiagudo (cuelga primero del gancho y luego descansa en la consola)
    e.objeto(c, (g) => {
      gorroElfo(g, gState.x, gState.y, gState.w, {
        ang: gState.ang,
        dobla: gState.dobla,
        pompon: gState.pompon,
        t,
      });
    });

    // Bruno examinando con la lupa en su mano derecha
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 270,
        suelo: 1880,
        alto: 1190,
        quien: BRUNO,
        pose: sacaLupa > 0.2 ? "senala" : "empuja",
        cara: t < POINTY ? "duda" : "listo",
        mira: 0.92,
        miraY: p.mezcla(-0.22, -0.05, p.rango(t, CHECK, POINTY)),
        manoD,
        delante: (g2) => {
          if (sacaLupa <= 0.02) return;
          lupa(g2, lx, ly, LUPA_R, {
            ang: LUPA_ANG,
            zoom: 1.72,
            opacidad: p.limita(sacaLupa * 1.4),
            dentro: (gl) => {
              gl.fillStyle = "#fae4a2";
              gl.fillRect(lx - LUPA_R * 2, ly - LUPA_R * 2, LUPA_R * 4, LUPA_R * 4);
              gl.fillStyle = "#f2d688";
              for (let i = -2; i <= 5; i++) gl.fillRect(i * 185, 400, 18, 1200);
              gorroElfo(gl, gState.x, gState.y, gState.w, {
                ang: gState.ang,
                dobla: gState.dobla,
                pompon: gState.pompon,
                t,
              });
            },
          });
        },
        t,
      })
    );

    // Destellos sobre la punta del gorro en «pointy» y «hat»
    if (t > POINTY - 0.05) {
      const k = p.rango(t, POINTY - 0.05, POINTY + 0.2) * (1 - p.rango(t, 31.42, 31.6) * 0.35);
      destello(c, 845, 920, 34 * k, "#fff8b8", t * 1.4, k);
      destello(c, 665, 995, 24 * k, "#ffffff", -t * 1.2, k);
    }
  });

  // Placa STEP 4 visible al inicio; se desvanece suavemente al acercar la lupa
  const opStep = p.visible(t, STEP4, CHECK + 0.15, 0.2);
  if (opStep > 0.01) {
    placaPaso(c, 225, 600, 4, { scale: p.rebota(p.rango(t, STEP4, STEP4 + 0.25)), opacidad: opStep });
  }

  // Rótulo breve en «pointy»
  if (t > POINTY + 0.05) {
    const s = p.rebota(p.rango(t, POINTY + 0.05, POINTY + 0.28));
    c.save();
    c.translate(725, 1385);
    c.scale(s, s);
    e.cifra(c, 0, 0, "POINTY!", { tam: 76, papel: "neutro" });
    c.restore();
  }
}
