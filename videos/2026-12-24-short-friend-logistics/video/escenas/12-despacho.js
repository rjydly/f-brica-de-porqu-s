// «Because Santa only signs the naughty list. Your short friend writes it.»
// Despacho cálido con chimenea: la mano de guante rojo firma la lista y la aparta; la cámara se abre y, en una silla altísima con gorro verde, está Sam.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAM, gorroEnPersona, hojaLista, libretaVerde, destello4, sombra } from "../comun.js";

export const empieza = "because@19";
const F19 = voz.frase(19);
const F20 = voz.frase(20);

export const FIRMA = F19.en("signs");
export const DESLIZA_HOJA = F19.en("list");
export const REVELA_SAM = F20.en("short");
export const SONRISA_FINAL = F20.en("writes");

function llamaChimenea(c, x, y, w, h, t) {
  const capas = [["#ff4d3d", 1, 1], ["#ff9a2e", 0.72, 0.72], ["#ffe05c", 0.45, 0.45]];
  capas.forEach(([col, kw, kh], j) => {
    const W = w * kw, H = h * kh;
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(x - W / 2, y);
      for (let i = 0; i < 3; i++) {
        const x0 = x - W / 2 + (W * i) / 3, x1 = x0 + W / 3;
        const punta = H * (0.78 + 0.25 * Math.sin(t * (7 + i * 2) + j));
        q.quadraticCurveTo(x0 + W / 6 + 10 * Math.sin(t * 5 + i), y - punta, x1, y - (i < 2 ? H * 0.2 : 0));
      }
      q.closePath();
    }, col, { plano: true, sinBorde: j > 0, grosor: 5 });
  });
}

function pilaHojas(c, x, baseY, w, n, { semilla = 0, titulo = false } = {}) {
  for (let i = 0; i < n; i++) {
    const dx = Math.sin(i * 2.1 + semilla) * 7;
    const dy = -i * 15;
    e.caja(c, x - w / 2 + dx, baseY + dy - 18, w, 20, 4, i % 2 ? "#f2e5c7" : "#fff6e3", { plano: true, grosor: 4 });
  }
  if (titulo) {
    hojaLista(c, x, baseY - n * 15 - 24, w * 0.92, w * 0.56, {
      ang: 0.04 * Math.sin(semilla),
      renglones: 3,
      titulo: "NAUGHTY",
      firma: 0.9,
    });
  }
}

function despachoFondo(c, t) {
  // Pared cálida con paneles de madera oscura
  c.fillStyle = "#4d2f2e";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#5c3936";
  for (let i = -4; i < 16; i++) {
    p.rectRedondo(c, -220 + i * 165, 520, 140, 1080, 12);
    c.fill();
  }
  // Suelo de madera y alfombra borgoña
  c.fillStyle = "#7a4a33";
  c.fillRect(-600, 1615, 2300, 900);
  e.pieza(c, (q) => p.poligonoRedondo(q, [[120, 1630], [990, 1630], [1120, 1860], [20, 1860]], 18), ["#9e2b36", "#731a23"], { plano: true, grosor: 6 });

  // Estantería alta llena de libros al fondo
  e.caja(c, 360, 560, 690, 740, 14, "#633828", { plano: true, grosor: 8 });
  const colsLibros = ["#2d7a4f", "#d93b47", "#3a6ea5", "#e09f3e", "#7a5195", "#c45b3e"];
  for (let row = 0; row < 4; row++) {
    const sy = 710 + row * 145;
    e.caja(c, 376, sy, 658, 22, 6, "#854f38", { plano: true, grosor: 5 });
    for (let i = 0; i < 13; i++) {
      const bx = 394 + i * 48, bh = 86 + ((i * 19 + row * 13) % 34);
      e.caja(c, bx, sy - bh, 40, bh, 5, colsLibros[(i + row * 2) % colsLibros.length], { plano: true, grosor: 4 });
      c.fillStyle = p.alfa("#ffebaa", 0.55);
      c.fillRect(bx + 6, sy - bh + 16, 28, 8);
    }
  }

  // Chimenea de piedra cálida a la izquierda
  e.objeto(c, (g) => {
    e.caja(g, -40, 1020, 325, 650, 12, ["#9c8f88", "#786b65"], { plano: true, grosor: 8 });
    e.caja(g, -65, 995, 375, 42, 12, "#73422f", { plano: true, grosor: 7 });
    // Boca oscura del hogar con resplandor y fuego
    e.pieza(g, (q) => p.rectRedondo(q, 25, 1315, 200, 355, 24), "#24191e", { plano: true, grosor: 7 });
    const glow = g.createRadialGradient(125, 1540, 20, 125, 1540, 360);
    glow.addColorStop(0, p.alfa("#ffae42", 0.48 + 0.1 * Math.sin(t * 9)));
    glow.addColorStop(1, "rgba(255,140,40,0)");
    g.fillStyle = glow;
    g.beginPath();
    g.arc(125, 1540, 360, 0, Math.PI * 2);
    g.fill();
    llamaChimenea(g, 125, 1650, 145, 165, t);
    // Leños cruzados
    e.caja(g, 52, 1632, 146, 28, 12, "#4f2e1e", { plano: true, grosor: 5 });
    // Calcetín rojo colgado de la repisa
    e.caja(g, 205, 1035, 36, 92, 12, "#d93b47", { plano: true, grosor: 5 });
    e.caja(g, 200, 1025, 46, 22, 8, "#ffffff", { plano: true, grosor: 4 });
  });

  // Corona navideña sobre la chimenea
  const wx = 122, wy = 835;
  e.trazo(c, (q) => p.circulo(q, wx, wy, 92), { papel: e.color.contorno, grosor: 52 });
  e.trazo(c, (q) => p.circulo(q, wx, wy, 92), { papel: "#1f7a4c", grosor: 36 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    e.bola(c, wx + Math.cos(a) * 92, wy + Math.sin(a) * 92, 11, i % 2 ? "#d93b47" : "#ffc93c", { plano: true, grosor: 4 });
  }
}

// Silla altísima de madera para el jefe real detrás del escritorio
function sillaAlta(c, x, seatY, floorY) {
  const w = 185;
  // Respaldo alto que sube detrás de Sam
  e.objeto(c, (g) => {
    for (const l of [-1, 1]) {
      e.caja(g, x + l * (w / 2 - 12) - 12, seatY - 475, 24, 495, 10, "#5e3222", { plano: true, grosor: 6 });
      e.bola(g, x + l * (w / 2 - 12), seatY - 486, 18, "#ffc93c", { plano: true, grosor: 5 });
    }
    for (let i = 0; i < 4; i++) {
      e.caja(g, x - w / 2 + 16, seatY - 420 + i * 95, w - 32, 22, 8, "#7a442d", { plano: true, grosor: 5 });
    }
  });
  // Patas larguísimas visibles por el hueco bajo el escritorio
  e.objeto(c, (g) => {
    const legH = floorY - seatY;
    for (const l of [-1, 1]) {
      // Patas traseras un poco más oscuras
      e.caja(g, x + l * 62 - 10, seatY, 20, legH - 18, 6, "#472418", { plano: true, grosor: 5 });
      // Patas delanteras más separadas y claras
      e.caja(g, x + l * 88 - 12, seatY, 24, legH, 7, "#6e3c28", { plano: true, grosor: 6 });
    }
    // Travesaños horizontales que delatan la altura absurda de la silla
    for (const fy of [seatY + legH * 0.34, seatY + legH * 0.62, seatY + legH * 0.84]) {
      e.caja(g, x - 94, fy, 188, 18, 6, "#854b33", { plano: true, grosor: 5 });
    }
    // Asiento y dos cojines gordos extra
    e.caja(g, x - 110, seatY - 20, 220, 34, 12, "#8c4f35", { plano: true, grosor: 6 });
    e.caja(g, x - 96, seatY - 58, 192, 42, 18, "#d93b47", { plano: true, grosor: 6 });
    e.caja(g, x - 88, seatY - 92, 176, 38, 16, "#ffc93c", { plano: true, grosor: 6 });
  });
}

// Mano de Santa con guante rojo de cinco dedos, puño blanco peludo y pluma dorada
function manoSanta(c, x, y, ang, { pluma = true } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  // Manga roja y puño blanco unidos a la muñeca (-18, -72)
  c.save();
  c.translate(-18, -72);
  c.rotate(-0.58);
  e.caja(c, -76, 18, 148, 720, 44, ["#d93b47", "#9e202c"], { grosor: 8, sombraEn: 18 });
  e.caja(c, -90, -24, 176, 72, 34, ["#ffffff", "#dfe6f2"], { grosor: 8, sombraEn: 12 });
  c.restore();
  // Pluma clásica con la punta en (0, 0) sujeta por el guante rojo
  if (pluma) {
    c.save();
    c.rotate(-0.45);
    e.pieza(c, (q) => p.poligono(q, [[-12, -48], [12, -48], [0, 0]]), "#ffc93c", { plano: true, grosor: 5 });
    e.caja(c, -13, -207, 26, 165, 10, "#232542", { plano: true, grosor: 6 });
    // Pluma blanca decorativa arriba
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(0, -192);
      q.quadraticCurveTo(44, -247, 18, -302);
      q.quadraticCurveTo(-28, -262, 0, -192);
      q.closePath();
    }, "#fff5df", { plano: true, grosor: 5 });
    c.restore();
  }
  // Guante rojo de cinco dedos agarrando el cuerpo de la pluma
  e.pieza(c, (q) => p.mano(q, -18, -72, 185, -0.58, { dobla: 0.52, izquierda: true }), ["#d93b47", "#9e202c"], { grosor: 8, sombraEn: 10 });
  c.restore();
}

export function pinta(c, t) {
  // En frase 19 macro a la izquierda sobre la hoja que firma Santa (Sam queda fuera a la derecha).
  // En frase 20 gran apertura revelando el despacho, las montañas de listas y a Sam en su silla altísima.
  const abre = p.recorrido([[F19.desde, 0], [49.78, 0], [50.56, 1], [F20.hasta + 0.5, 1]])(t);
  const cx = p.mezcla(270, 540, abre);
  const cy = p.mezcla(1340, 1000, abre);
  const zoom = p.mezcla(1.78, 1.0, abre);

  const firmaU = p.llega(p.rango(t, FIRMA - 0.08, FIRMA + 0.52));
  const deslizaU = p.suaviza(p.rango(t, DESLIZA_HOJA - 0.06, DESLIZA_HOJA + 0.54));
  const manoEntra = p.llega(p.rango(t, F19.en("santa") - 0.08, FIRMA - 0.08));
  const manoSale = p.parte(p.rango(t, DESLIZA_HOJA + 0.25, DESLIZA_HOJA + 0.65));

  const miraSam = p.rango(t, SONRISA_FINAL - 0.08, SONRISA_FINAL + 0.2);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    despachoFondo(c, t);

    // Silla altísima detrás del escritorio (Sam en x = 725)
    sillaAlta(c, 725, 1260, 1715);

    // Sam sentado muy alto, con el gorro verde de elfo, escribiendo concentrado y luego sonriendo igual que en la cocina
    c.save();
    c.beginPath();
    c.rect(400, 300, 650, 995);
    c.clip();
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 725,
        suelo: 1315,
        alto: 620,
        quien: SAM,
        pose: "sentado",
        cara: miraSam > 0.4 ? "listo" : "normal",
        mira: 0,
        miraY: p.mezcla(0.55, 0, miraSam),
        t,
        delante: (gg, r) => gorroEnPersona(gg, r, { ang: -0.05, inclina: 1 }),
      });
    });
    c.restore();

    // Escritorio de madera oscuro con hueco amplio bajo la tabla para ver las patas altísimas de la silla
    e.objeto(c, (g) => {
      // Pedestal izquierdo de cajones y pata fina derecha
      e.caja(g, 52, 1385, 315, 335, 10, "#593122", { plano: true, grosor: 8 });
      for (let i = 0; i < 2; i++) {
        e.caja(g, 82, 1418 + i * 145, 255, 118, 10, "#6e3e2b", { plano: true, grosor: 6 });
        e.bola(g, 210, 1477 + i * 145, 12, "#ffc93c", { plano: true, grosor: 4 });
      }
      e.caja(g, 945, 1385, 58, 335, 8, "#593122", { plano: true, grosor: 8 });
      // Tabla principal del escritorio
      e.caja(g, 38, 1265, 995, 125, 18, ["#7d4934", "#542d1e"], { grosor: 8, sombraEn: 16 });
      // Tapete verde clásico de escritorio en el centro
      e.caja(g, 92, 1278, 888, 92, 14, "#1e6e48", { plano: true, grosor: 6 });
    });

    // Montañas gigantes de listas por el escritorio y por el suelo
    pilaHojas(c, 185, 1280, 195, 8, { semilla: 1, titulo: true });
    pilaHojas(c, 365, 1275, 170, 5, { semilla: 3 });
    pilaHojas(c, 925, 1285, 185, 7, { semilla: 5, titulo: true });
    pilaHojas(c, 155, 1710, 215, 6, { semilla: 2 });
    pilaHojas(c, 935, 1720, 200, 5, { semilla: 7 });

    // Libreta verde «SHORT JOKES» al lado de Sam y su hoja de trabajo en la que escribe sin parar
    libretaVerde(c, 540, 1315, 162, 115, { ang: -0.06, renglones: 4, pluma: false });
    const escribiendo = 1 - miraSam;
    hojaLista(c, 725, 1322, 185, 120, { ang: 0.04, renglones: 4, conCaras: true, firma: 0 });
    // Pluma de Sam moviéndose sobre la hoja hasta que levanta la mirada
    const penX = 725 + 24 * Math.sin(t * 28) * escribiendo;
    const penY = 1310 + 8 * Math.cos(t * 22) * escribiendo;
    c.save();
    c.translate(penX, penY);
    c.rotate(0.45 - 0.15 * miraSam);
    e.caja(c, -8, -88, 16, 78, 6, "#232542", { plano: true, grosor: 5 });
    e.pieza(c, (q) => p.poligono(q, [[-8, -14], [8, -14], [0, 6]]), "#ffc93c", { plano: true, grosor: 4 });
    c.restore();

    // Destello cómico cuando Sam nos mira con su sonrisa helada
    if (miraSam > 0.3) {
      destello4(c, 815, 960, 26 * p.latido(t, SONRISA_FINAL + 0.16, 0.25), { color: "#fff5b5" });
    }

    // Hoja grande del macro en el lado izquierdo: Santa la firma y la aparta sobre la montaña de la izquierda
    const sheetX = p.mezcla(270, 185, deslizaU);
    const sheetY = p.mezcla(1340, 1245, deslizaU);
    const sheetEsc = p.mezcla(1, 0.56, deslizaU);
    const sheetAng = p.mezcla(-0.03, -0.2, deslizaU);
    c.save();
    c.translate(sheetX, sheetY);
    c.scale(sheetEsc, sheetEsc);
    hojaLista(c, 0, 0, 340, 410, {
      ang: sheetAng,
      titulo: "NAUGHTY LIST",
      renglones: 6,
      conCaras: true,
      firma: firmaU,
    });
    c.restore();

    // Mano con guante rojo y puño blanco que entra, firma sin mirar y se retira
    const posXFirma = p.mezcla(190, 365, firmaU);
    const posYFirma = 1475 + 8 * Math.sin(firmaU * Math.PI * 5) * (firmaU > 0.02 && firmaU < 0.98 ? 1 : 0);
    const manoX = p.mezcla(690, posXFirma, manoEntra) - 90 * deslizaU + 640 * manoSale;
    const manoY = p.mezcla(1360, posYFirma, manoEntra) - 45 * deslizaU + 110 * manoSale;
    if (manoSale < 0.99) {
      manoSanta(c, manoX, manoY, -0.18 + 0.12 * deslizaU, { pluma: true });
    }
  });
}
