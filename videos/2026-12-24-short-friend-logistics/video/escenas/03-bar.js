// «Sign one. Ask what they do in December. They say logistics. They never say for how many houses.»
// Bar con luces de Navidad: la pregunta, el macro con la tarjeta LOGISTICS y el mapa del mundo lleno de casitas que Sam intenta tapar sudando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SAM, corbata, lucesNavidad, sombra } from "../comun.js";

export const empieza = "sign@3";
const F3 = voz.frase(3);
const F4 = voz.frase(4);
const F5 = voz.frase(5);

export const SIGN1 = F3.en("sign");
export const FREEZE = F3.en("december");
export const TARJETA = F4.en("logistics");
export const MAPA = F5.en("never");
export const CASAS = F5.en("houses");

// Continentes simplificados en coordenadas normalizadas (0..1) dentro del mapa del mundo
const CONTINENTES = [
  // Norteamérica + Centroamérica
  [[0.05, 0.22], [0.12, 0.16], [0.21, 0.15], [0.24, 0.22], [0.28, 0.19], [0.32, 0.24], [0.28, 0.3], [0.24, 0.34], [0.24, 0.41], [0.21, 0.4], [0.19, 0.47], [0.22, 0.53], [0.18, 0.52], [0.14, 0.44], [0.11, 0.36], [0.08, 0.28]],
  // Groenlandia
  [[0.31, 0.08], [0.39, 0.09], [0.38, 0.17], [0.32, 0.18]],
  // Sudamérica
  [[0.22, 0.55], [0.29, 0.55], [0.36, 0.64], [0.34, 0.73], [0.28, 0.84], [0.25, 0.92], [0.22, 0.89], [0.21, 0.72], [0.19, 0.61]],
  // Europa + Asia
  [[0.44, 0.26], [0.46, 0.2], [0.51, 0.14], [0.55, 0.19], [0.61, 0.15], [0.76, 0.14], [0.91, 0.19], [0.93, 0.25], [0.86, 0.29], [0.85, 0.37], [0.79, 0.44], [0.76, 0.53], [0.72, 0.46], [0.66, 0.51], [0.61, 0.41], [0.56, 0.44], [0.52, 0.37], [0.48, 0.41], [0.44, 0.39]],
  // África
  [[0.43, 0.45], [0.53, 0.44], [0.59, 0.5], [0.63, 0.57], [0.59, 0.66], [0.56, 0.82], [0.51, 0.87], [0.47, 0.75], [0.46, 0.62], [0.41, 0.55]],
  // Australia
  [[0.77, 0.7], [0.84, 0.67], [0.91, 0.72], [0.92, 0.82], [0.85, 0.86], [0.76, 0.82]],
];

function dentroPoligono(px, py, poly) {
  let ok = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    const cruza = (yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (cruza) ok = !ok;
  }
  return ok;
}

// Precalculamos ~170 casitas encendidas distribuidas dentro de los continentes (determinista y rápido)
const rzC = p.azar("casas-mapa");
const CASITAS = [];
for (let i = 0; i < 650 && CASITAS.length < 165; i++) {
  const u = rzC.entre(0.05, 0.93), v = rzC.entre(0.14, 0.9);
  if (CONTINENTES.some((poly) => dentroPoligono(u, v, poly))) {
    CASITAS.push({ u, v, d: (u * 0.65 + v * 0.25) + rzC.entre(-0.08, 0.08), s: rzC.entre(0.85, 1.35) });
  }
}

function vasoBar(c, x, y, h, { ang = 0, color = "#f0a03a" } = {}) {
  const w = h * 0.68;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (q) => p.rectRedondo(q, -w / 2, -h / 2, w, h, 8), "#e6f5ff", { plano: true, grosor: 5 });
  c.save();
  p.rectRedondo(c, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 5);
  c.clip();
  c.fillStyle = color;
  c.fillRect(-w / 2, -h * 0.06, w, h * 0.65);
  c.fillStyle = "#ffe0a8";
  c.fillRect(-w / 2, -h * 0.06, w, 10);
  // Cubito de hielo
  c.fillStyle = "rgba(255,255,255,0.68)";
  p.rectRedondo(c, -w * 0.26, -h * 0.02, w * 0.34, w * 0.32, 5);
  c.fill();
  c.restore();
  c.restore();
}

function tarjetaLogistics(c, x, y, w, h, u) {
  if (u <= 0.01) return;
  const k = p.rebota(p.limita(u, 0, 1));
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  c.rotate(-0.05);
  e.objeto(c, (g) => {
    e.caja(g, -w / 2, -h / 2, w, h, 16, "#ffffff", { plano: true, grosor: 7 });
    // Banda verde a la izquierda
    e.caja(g, -w / 2, -h / 2, w * 0.14, h, 12, "#1f7a4c", { plano: true, grosor: 6 });
    // Pequeño icono de caja dorada
    e.caja(g, -w / 2 + w * 0.22, -h * 0.36, 34, 30, 5, "#ffc93c", { plano: true, grosor: 4 });
    // Líneas decorativas limpias (sin inventar palabras)
    g.fillStyle = "#c9d4e5";
    p.rectRedondo(g, -w / 2 + w * 0.39, -h * 0.18, w * 0.48, 10, 5);
    g.fill();
    g.fillStyle = "#dde4f0";
    p.rectRedondo(g, -w * 0.28, h * 0.22, w * 0.62, 9, 4.5);
    g.fill();
    // Palabra exacta de la voz
    g.fillStyle = e.color.contorno;
    g.font = e.letra("fuerte", Math.round(h * 0.3));
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("LOGISTICS", w * 0.06, h * 0.04);
  });
  c.restore();
}

function mapaMundo(c, x, y, w, h, desenrolla, lucesU, t) {
  const altoActual = h * p.limita(desenrolla, 0, 1);
  // Tubo superior de madera
  e.caja(c, x - 34, y - 24, w + 68, 34, 16, "#8c5736", { plano: true, grosor: 7 });
  if (altoActual <= 10) return;

  // Pergamino recortado al desenrollarse
  c.save();
  p.rectRedondo(c, x, y, w, altoActual, 12);
  c.clip();
  e.caja(c, x, y, w, h, 10, ["#f7e8c4", "#e3cea0"], { plano: true, grosor: 7 });
  // Cuadrícula sutil de mapa antiguo
  c.strokeStyle = p.alfa("#a68a5c", 0.25);
  c.lineWidth = 3;
  for (let i = 1; i < 6; i++) {
    c.beginPath();
    c.moveTo(x + (w * i) / 6, y);
    c.lineTo(x + (w * i) / 6, y + h);
    c.stroke();
  }
  for (let j = 1; j < 5; j++) {
    c.beginPath();
    c.moveTo(x, y + (h * j) / 5);
    c.lineTo(x + w, y + (h * j) / 5);
    c.stroke();
  }
  // Continentes verdes
  for (const poly of CONTINENTES) {
    const pts = poly.map(([u, v]) => [x + u * w, y + v * h]);
    e.pieza(c, (q) => p.poligonoRedondo(q, pts, 6), ["#4aa86c", "#2d7a4a"], { plano: true, grosor: 5 });
  }
  // Miles de casitas amarillas encendiéndose en oleadas
  if (lucesU > 0.01) {
    for (const h0 of CASITAS) {
      const k = p.rango(lucesU * 1.45 - h0.d * 0.72, 0, 0.25);
      if (k <= 0.02) continue;
      const hx = x + h0.u * w, hy = y + h0.v * h;
      const s = (10 + 4 * k) * h0.s * (0.9 + 0.1 * Math.sin(t * 7 + h0.d * 20));
      p.circulo(c, hx, hy, s * 1.45);
      c.fillStyle = p.alfa("#ffe77a", 0.38 * k);
      c.fill();
      c.fillStyle = "#fff199";
      c.fillRect(hx - s * 0.55, hy - s * 0.1, s * 1.1, s * 0.9);
      c.fillStyle = "#d94a38";
      p.poligono(c, [[hx - s * 0.75, hy - s * 0.08], [hx, hy - s * 0.88], [hx + s * 0.75, hy - s * 0.08]]);
      c.fill();
    }
  }
  c.restore();

  // Borde visible y rodillo inferior
  e.trazo(c, (q) => p.rectRedondo(q, x, y, w, altoActual, 12), { papel: e.color.contorno, grosor: 8 });
  e.caja(c, x - 34, y + altoActual - 14, w + 68, 32, 16, "#8c5736", { plano: true, grosor: 7 });
}

function fondoBar(c, t) {
  // Pared cálida borgoña-madera con espejos, botellas y guirnalda de luces
  c.fillStyle = "#4d2b38";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#5c3443";
  for (let i = -6; i < 20; i++) c.fillRect(-400 + i * 110, -400, 40, 1650);
  // Espejo grande tras la barra
  e.caja(c, 120, 620, 840, 500, 24, "#6f4938", { plano: true, grosor: 8 });
  e.caja(c, 146, 646, 788, 448, 16, "#37445c", { plano: true, grosor: 5 });
  // Reflejos suaves en el espejo
  c.fillStyle = "rgba(255,255,255,0.08)";
  p.poligono(c, [[230, 646], [360, 646], [190, 1094], [146, 1094]]);
  c.fill();
  // Estantes con botellas de colores
  const coloresBot = ["#2fa86b", "#e85c4a", "#ffc93c", "#3aa0ff", "#c46ad6", "#e08434"];
  for (const sy of [855, 1015]) {
    e.caja(c, 130, sy, 820, 22, 8, "#8c5736", { plano: true, grosor: 6 });
    for (let i = 0; i < 11; i++) {
      const bx = 180 + i * 68, bh = 82 + ((i * 23) % 34), col = coloresBot[(i + sy) % coloresBot.length];
      e.caja(c, bx - 16, sy - bh, 32, bh, 8, col, { plano: true, grosor: 5 });
      e.caja(c, bx - 8, sy - bh - 24, 16, 26, 4, col, { plano: true, grosor: 4 });
      c.fillStyle = "#fff5df";
      c.fillRect(bx - 12, sy - bh * 0.56, 24, 22);
    }
  }
  // Barra de madera al fondo medio (así vemos el cuerpo entero de Sam y su baja estatura)
  e.caja(c, -300, 1140, 1700, 56, 14, "#a66c44", { plano: true, grosor: 8 });
  e.caja(c, -300, 1196, 1700, 385, 8, "#5e3624", { plano: true, grosor: 8 });
  c.fillStyle = "#47271a";
  for (let i = -2; i < 10; i++) {
    p.rectRedondo(c, -220 + i * 190, 1236, 145, 290, 12);
    c.fill();
  }
  // Reposapiés de latón
  e.caja(c, -300, 1515, 1700, 18, 9, "#e6b44c", { plano: true, grosor: 5 });
  // Suelo oscuro cálido de tablas
  c.fillStyle = "#875338";
  c.fillRect(-600, 1565, 2300, 900);
  c.fillStyle = "#6e402a";
  for (let i = -4; i < 10; i++) {
    p.poligono(c, [[540 + (i - 3) * 230, 1565], [540 + (i - 3) * 230 + 16, 1565], [540 + (i - 3) * 430 + 26, 2400], [540 + (i - 3) * 430, 2400]]);
    c.fill();
  }
  // Dos taburetes rojos a los lados
  for (const tx of [125, 960]) {
    e.caja(c, tx - 14, 1420, 28, 175, 8, "#c3cbdc", { plano: true, grosor: 6 });
    e.caja(c, tx - 52, 1575, 104, 24, 10, "#97a2bb", { plano: true, grosor: 5 });
    e.pieza(c, (q) => p.ovalo(q, tx, 1410, 62, 24), "#d93b47", { plano: true, grosor: 6 });
  }
  // Luces de Navidad encendidas arriba
  lucesNavidad(c, -80, 520, 1160, 520, 74, t, { n: 11, tam: 16, velocidad: 2.8 });
}

export function pinta(c, t) {
  // Cámara continua de tres paradas: general (frase 3) -> macro Sam (frase 4) -> general mapa gigante (frase 5)
  const cx = p.recorrido([[F3.desde, 540], [8.85, 540], [9.22, 760], [10.48, 760], [10.95, 540], [12.78, 540]])(t);
  const cy = p.recorrido([[F3.desde, 1000], [8.85, 1000], [9.22, 1085], [10.48, 1085], [10.95, 995], [12.78, 995]])(t);
  const zoom = p.recorrido([[F3.desde, 1.0], [8.85, 1.0], [9.22, 1.66], [10.48, 1.66], [10.95, 1.0], [12.78, 1.0]])(t);

  const enMapa = p.rango(t, MAPA - 0.1, MAPA + 0.45);
  const desenrolla = p.llega(p.rango(t, MAPA - 0.12, MAPA + 0.42));
  const lucesMapa = p.rango(t, MAPA + 0.25, CASAS + 0.45);
  const tarjetaU = p.rango(t, TARJETA - 0.05, TARJETA + 0.2) * (1 - p.rango(t, 10.45, 10.65));

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    fondoBar(c, t);

    // El mapa del mundo se despliega detrás de Sam cubriendo la barra
    if (desenrolla > 0.01) {
      mapaMundo(c, 55, 545, 970, 740, desenrolla, lucesMapa, t);
    }

    // Teo: a la izquierda preguntando; cuando se abre el mapa, se aparta para dejarlo entero
    const teoX = 225 - 260 * enMapa;
    sombra(c, teoX, 1665, 170);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: teoX,
        suelo: 1655,
        alto: 1050,
        quien: TEO,
        pose: enMapa > 0.3 ? "quieto" : (t > F3.en("ask") && t < FREEZE + 0.2 ? "senala" : "quieto"),
        cara: enMapa > 0.3 ? "duda" : "feliz",
        mira: 1,
        miraY: enMapa > 0.3 ? -0.2 : 0.25,
        habla: t > F3.en("ask") && t < F3.hasta,
        t,
        manoI: [teoX - 155, 1295],
        ...(enMapa < 0.3 && t > F3.en("ask") && t < FREEZE + 0.2 ? { manoD: [teoX + 330, 1250] } : {}),
        delante: (gg, r) => vasoBar(gg, r.manoI[0], r.manoI[1] - 48, 92, { color: "#e85c4a" }),
      });
    });

    // Sam: bajito con corbata; se congela en «December», saca tarjeta LOGISTICS y luego intenta tapar el mapa sudando
    const samX = p.mezcla(760, 540, enMapa);
    const congelado = t >= FREEZE && t < 9.1;
    const samPose = enMapa > 0.2 ? ["quieto", "jarras", 0] : "quieto";
    const samCara = enMapa > 0.2 ? "susto" : (t < FREEZE ? "normal" : (t < F4.desde ? "duda" : "normal"));
    const brazoTapa = p.llega(p.rango(t, MAPA + 0.15, MAPA + 0.55));
    sombra(c, samX, 1665, 130);

    const manoI = enMapa > 0.08
      ? [p.mezcla(665, samX - 225, brazoTapa), p.mezcla(1270, 1185 + 10 * Math.sin(t * 14), brazoTapa)]
      : (tarjetaU > 0.02 ? [586, 1378] : [665, congelado ? 1235 : 1265 + 8 * Math.sin(t * 2)]);
    const manoD = enMapa > 0.08
      ? [p.mezcla(845, samX + 225, brazoTapa), p.mezcla(1310, 1185 - 10 * Math.sin(t * 14), brazoTapa)]
      : (tarjetaU > 0.02 ? [930, 1362] : undefined);

    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: samX,
        suelo: 1655,
        alto: 760,
        quien: SAM,
        pose: samPose,
        cara: samCara,
        mira: enMapa > 0.2 ? 0 : (t >= F4.desde && t < 10.6 ? 0 : -0.85),
        miraY: 0,
        habla: t > F4.desde && t < F4.hasta,
        sudor: enMapa > 0.35,
        t: congelado ? FREEZE : t,
        manoI,
        ...(manoD ? { manoD } : {}),
        delante: (gg, r) => {
          corbata(gg, r);
          if (enMapa < 0.15 && t < 9.3) vasoBar(gg, r.manoI[0] - 8, r.manoI[1] - 42, 88, { ang: congelado ? 0.18 : 0.04 });
        },
      });
    });
    // La tarjeta, delante de los brazos: los dedos asoman por los lados y la palabra se lee entera
    if (tarjetaU > 0.01) tarjetaLogistics(c, 758, 1300, 366, 208, tarjetaU);
  });

  // Placa «SIGN 1» en frase 3
  const s1 = p.visible(t, SIGN1 - 0.02, 8.92, 0.18);
  if (s1 > 0.01) {
    const sc = p.rebota(p.rango(t, SIGN1, SIGN1 + 0.24));
    c.save();
    c.translate(540, 620);
    c.scale(sc, sc);
    e.cifra(c, 0, 0, "SIGN 1", { tam: 96, papel: "acento", opacidad: s1 });
    c.restore();
  }
}
