// Lo que comparten las escenas de «Your short friend doesn't get Christmas off»:
// personajes, accesorios, regalos, el lazo dorado, el carbón, la libreta, relojes, ventana nevada, árbol y los dos interiores compartidos (cena y salón).
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// Personajes fijos: misma ropa en todo el vídeo (Teo cambia solo a su pijama azul la mañana del 25).
export const TEO = { ...p.GENTE.bruno };
export const TEO_PIJAMA = { ...p.GENTE.bruno, ropa: "#4f8ef0", franja: "#d6ecff", pantalon: "#4f8ef0", zapatos: "#d9504a" };
export const SAM = { ...p.GENTE.samir, barba: false };

// Convierte un punto devuelto por p.persona ([x, y] o { x, y }) a [x, y].
export const pt = (v) => (Array.isArray(v) ? v : v && typeof v.x === "number" ? [v.x, v.y] : null);

// Medidas compartidas de los sitios para que las escenas pisen el mismo suelo y encajen sus objetos.
export const SUELO_CENA = 1710;
export const SUELO_SALON = 1610;
export const VENTANA_CENA = { x: 635, y: 590, w: 365, h: 635 };
export const ARBOL_SALON = { x: 205, base: 1555, alto: 980 };

const MADERA = "#7d4f38";
const MADERA_OSC = "#543222";
const MADERA_CLARA = "#b57d56";
const PINO = "#1f7a4c";
const PINO_OSC = "#145434";
const PINO_CLARO = "#2e9c63";
const ORO = "#ffc93c";
const ORO_OSC = "#e09a16";
const ORO_CLARO = "#ffea8f";
const CREMA = "#fff5df";
const ROJO_NAV = "#d93b47";

// Azar fijo para copos de nieve: rápido y reproducible en cualquier fotograma.
const rzNieve = p.azar("nieve-navidad");
const COPOS = Array.from({ length: 110 }, () => ({
  x: rzNieve.entre(-260, 1340),
  y: rzNieve.entre(0, 2200),
  r: rzNieve.entre(4, 12),
  v: rzNieve.entre(75, 220),
  onda: rzNieve.entre(0, Math.PI * 2),
  amp: rzNieve.entre(14, 52),
  capa: rzNieve.entero(0, 2),
}));

const rzVent = p.azar("copos-ventana");
const COPOS_VENT = Array.from({ length: 34 }, () => ({
  x: rzVent(),
  y: rzVent(),
  r: rzVent.entre(2.5, 6.5),
  v: rzVent.entre(0.08, 0.22),
  f: rzVent.entre(0, Math.PI * 2),
}));

// Sombra ovalada de contacto en el suelo.
// x, y: centro; rx: semiancho; ry: semialto opcional; opacidad: 0..1.
export function sombra(c, x, y, rx, { ry, opacidad = 0.24 } = {}) {
  const w = Math.max(0.1, rx), h = Math.max(0.1, ry ?? w * 0.17);
  c.save();
  c.fillStyle = p.alfa("#1f1b3d", opacidad);
  p.ovalo(c, x, y, w, h);
  c.fill();
  c.restore();
}

// Destello de cuatro puntas para el lazo, el carbón y la magia.
// x, y: centro; r: radio de las puntas; ang: giro en radianes.
export function destello4(c, x, y, r, { color = "#fff6b8", borde = true, ang = 0, opacidad = 1 } = {}) {
  if (r <= 0.5 || opacidad <= 0.01) return;
  const k = r * 0.22;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);
  const traza = (g) => {
    g.beginPath();
    g.moveTo(0, -r);
    g.quadraticCurveTo(k * 0.4, -k * 0.4, r, 0);
    g.quadraticCurveTo(k * 0.4, k * 0.4, 0, r);
    g.quadraticCurveTo(-k * 0.4, k * 0.4, -r, 0);
    g.quadraticCurveTo(-k * 0.4, -k * 0.4, 0, -r);
    g.closePath();
  };
  traza(c);
  if (borde) {
    c.lineWidth = Math.max(2, r * 0.14);
    c.lineJoin = "round";
    c.strokeStyle = e.color.contorno;
    c.stroke();
  }
  c.fillStyle = color;
  c.fill();
  c.restore();
}

// Manchas de hollín/carbón sobre la cara y el pecho de Teo (usar dentro de `delante` de p.persona).
// r: objeto que devuelve p.persona; k: intensidad de 0 a 1.
export function tizne(c, r, k = 1) {
  const cab = pt(r && r.cabeza), pec = pt(r && r.pecho);
  if (!cab || !pec || k <= 0.01) return;
  const rad = r.radio || 120;
  const manchas = [
    [-0.46, 0.14, 0.22, 0.12, -0.2],
    [0.38, -0.34, 0.2, 0.1, 0.3],
    [0.44, 0.22, 0.17, 0.1, 0.15],
    [-0.18, -0.38, 0.14, 0.08, -0.1],
    [0.02, 0.04, 0.1, 0.06, 0.1],
  ];
  c.save();
  c.globalAlpha *= p.limita(k, 0, 1) * 0.72;
  c.fillStyle = "#2b2a38";
  for (const [dx, dy, rx, ry, a] of manchas) {
    p.ovalo(c, cab[0] + dx * rad, cab[1] + dy * rad, rx * rad, ry * rad, a);
    c.fill();
  }
  c.globalAlpha *= 0.85;
  for (const [dx, dy, rx, ry, a] of [[-0.25, -0.1, 0.26, 0.12, -0.25], [0.22, 0.2, 0.28, 0.13, 0.2]]) {
    p.ovalo(c, pec[0] + dx * rad, pec[1] + dy * rad, rx * rad, ry * rad, a);
    c.fill();
  }
  c.restore();
}

// Botones y bolsillo del pijama de Teo (usar dentro de `delante` de p.persona cuando lleva TEO_PIJAMA).
export function pijamaDetalle(c, r) {
  const pec = pt(r && r.pecho);
  if (!pec) return;
  const rad = r.radio || 120;
  c.save();
  c.fillStyle = e.color.contorno;
  c.fillRect(pec[0] - 3, pec[1] - rad * 0.44, 6, rad * 0.85);
  for (let i = 0; i < 3; i++) {
    p.circulo(c, pec[0], pec[1] - rad * 0.26 + i * rad * 0.24, Math.max(4, rad * 0.055));
    c.fillStyle = "#fff8eb";
    c.fill();
    c.lineWidth = Math.max(2, rad * 0.025);
    c.strokeStyle = e.color.contorno;
    c.stroke();
  }
  e.caja(c, pec[0] + rad * 0.18, pec[1] - rad * 0.2, rad * 0.28, rad * 0.26, 8, "#3a78d9", { plano: true, grosor: 4 });
  c.restore();
}

// Corbata sencilla sobre la camisa (para el chiste de «logistics» en el bar si hace falta).
export function corbata(c, r, { color = ROJO_NAV, colorRaya = ORO } = {}) {
  const cab = pt(r && r.cabeza), pec = pt(r && r.pecho);
  if (!cab || !pec) return;
  const rad = r.radio || 120, y0 = cab[1] + rad * 0.9, w = rad * 0.22, h = Math.max(30, pec[1] - y0 + rad * 0.52);
  c.save();
  e.pieza(c, (g) => p.poligono(g, [
    [pec[0] - w * 0.36, y0 + h * 0.18],
    [pec[0] + w * 0.36, y0 + h * 0.18],
    [pec[0] + w * 0.65, y0 + h * 0.8],
    [pec[0], y0 + h],
    [pec[0] - w * 0.65, y0 + h * 0.8],
  ]), color, { plano: true, grosor: Math.max(3, rad * 0.03) });
  c.save();
  p.poligono(c, [
    [pec[0] - w * 0.36, y0 + h * 0.18],
    [pec[0] + w * 0.36, y0 + h * 0.18],
    [pec[0] + w * 0.65, y0 + h * 0.8],
    [pec[0], y0 + h],
    [pec[0] - w * 0.65, y0 + h * 0.8],
  ]);
  c.clip();
  c.strokeStyle = colorRaya;
  c.lineWidth = Math.max(4, rad * 0.055);
  for (let i = 0; i < 3; i++) {
    const yy = y0 + h * (0.34 + i * 0.2);
    c.beginPath();
    c.moveTo(pec[0] - w, yy - w * 0.45);
    c.lineTo(pec[0] + w, yy + w * 0.45);
    c.stroke();
  }
  c.restore();
  e.pieza(c, (g) => p.poligonoRedondo(g, [
    [pec[0] - w * 0.56, y0],
    [pec[0] + w * 0.56, y0],
    [pec[0] + w * 0.36, y0 + h * 0.22],
    [pec[0] - w * 0.36, y0 + h * 0.22],
  ], 5), color, { plano: true, grosor: Math.max(3, rad * 0.03) });
  c.restore();
}

// Gorro verde de elfo con cenefa festoneada blanca/roja y pompón que bota.
// x, y: centro de la base; w: ancho del borde; ang: inclinación en rad; inclina: +1 derecha / -1 izquierda; pomponBot: desplazamiento del pompón.
export function gorroElfo(c, x, y, w, { ang = 0, inclina = 1, pomponBot = 0, grosor } = {}) {
  const s = Math.max(10, w), g = grosor ?? Math.max(4, Math.min(8, s * 0.04));
  const h = s * 0.92, d = inclina >= 0 ? 1 : -1;
  const px = d * s * 0.58, py = -h * 0.62 + pomponBot;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  // Cono curvado verde
  const cono = (q) => {
    q.beginPath();
    q.moveTo(-s * 0.48, 0);
    q.bezierCurveTo(-s * 0.4, -h * 0.78, d * s * 0.14, -h * 1.05, px, py);
    q.bezierCurveTo(d * s * 0.22, -h * 0.5, s * 0.42, -h * 0.28, s * 0.48, 0);
    q.closePath();
  };
  e.pieza(c, cono, [PINO_CLARO, PINO_OSC], { grosor: g, sombraEn: s * 0.09 });
  // Franja de brillo lateral sobre el cono
  c.save();
  cono(c);
  c.clip();
  c.strokeStyle = p.alfa("#7ee6a6", 0.45);
  c.lineWidth = s * 0.07;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-d * s * 0.22, -h * 0.18);
  c.quadraticCurveTo(-d * s * 0.08, -h * 0.62, d * s * 0.25, -h * 0.76);
  c.stroke();
  c.restore();
  // Cuello en picos rojos
  const picos = 5;
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(-s * 0.52, -s * 0.02);
    for (let i = 0; i < picos; i++) {
      const x0 = -s * 0.52 + (s * 1.04 * i) / picos;
      const xm = x0 + (s * 1.04) / picos / 2;
      const x1 = x0 + (s * 1.04) / picos;
      q.lineTo(xm, s * 0.16);
      q.lineTo(x1, -s * 0.02);
    }
    q.closePath();
  }, ROJO_NAV, { plano: true, grosor: g * 0.85 });
  // Cascabelitos dorados en cada pico
  for (let i = 0; i < picos; i++) {
    const xm = -s * 0.52 + (s * 1.04 * (i + 0.5)) / picos;
    e.bola(c, xm, s * 0.17, Math.max(2, s * 0.042), ORO, { plano: true, grosor: g * 0.5 });
  }
  // Banda blanca peluda
  e.caja(c, -s * 0.54, -s * 0.12, s * 1.08, s * 0.19, s * 0.095, CREMA, { grosor: g * 0.9, sombraEn: s * 0.04 });
  // Pompón en la punta
  e.bola(c, px, py + s * 0.03, Math.max(4, s * 0.145), CREMA, { grosor: g * 0.9, sombraEn: s * 0.045 });
  c.restore();
}

// Coloca el gorro verde bien ajustado sobre la cabeza de una persona (dentro de `delante`).
export function gorroEnPersona(c, r, { ang = -0.06, inclina = 1, pomponBot = 0 } = {}) {
  const cab = pt(r && r.cabeza);
  if (!cab) return;
  const rad = r.radio || 120;
  gorroElfo(c, cab[0] + Math.sin(ang) * 10, cab[1] - rad * 0.86, rad * 1.94, { ang, inclina, pomponBot });
}

// Mochila roja/naranja con correas, bolsillo frontal y opción de llevar el gorro verde asomando por la cremallera.
// x, y: centro de la mochila; w: ancho; conGorro: 0..1 cuánto asoma el gorro de elfo; pomponBot: bote del pompón.
export function mochila(c, x, y, w, { ang = 0, conGorro = 1, pomponBot = 0, color = "#d95b38", colorBolsillo = "#b84327" } = {}) {
  const h = w * 1.18, g = Math.max(4, Math.min(8, w * 0.035));
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  // Correa lateral y asa superior
  e.trazo(c, (q) => {
    q.beginPath();
    q.arc(0, -h * 0.48, w * 0.16, Math.PI, 0);
  }, { papel: "#543222", grosor: w * 0.075 });
  e.caja(c, -w * 0.56, -h * 0.25, w * 0.16, h * 0.55, w * 0.08, "#543222", { plano: true, grosor: g });
  // Gorro asomando por la abertura superior (pintado detrás del labio frontal)
  if (conGorro > 0.05) {
    c.save();
    c.beginPath();
    c.rect(-w * 1.2, -h * 1.65, w * 2.4, h * 1.32);
    c.clip();
    gorroElfo(c, 0, -h * (0.34 + 0.14 * conGorro), w * 0.92, { ang: -0.18, inclina: 1, pomponBot, grosor: g * 0.9 });
    c.restore();
  }
  // Cuerpo principal
  e.pieza(c, (q) => p.rectRedondo(q, -w * 0.48, -h * 0.46, w * 0.96, h * 0.92, w * 0.26), [color, p.oscurece(color, 0.24)], { grosor: g, sombraEn: w * 0.09 });
  // Cremallera superior abierta
  e.caja(c, -w * 0.36, -h * 0.36, w * 0.72, h * 0.12, w * 0.06, "#3b231d", { plano: true, grosor: g * 0.7 });
  // Bolsillo inferior frontal
  e.pieza(c, (q) => p.rectRedondo(q, -w * 0.35, h * 0.02, w * 0.7, h * 0.36, w * 0.14), [colorBolsillo, p.oscurece(colorBolsillo, 0.2)], { grosor: g * 0.85, sombraEn: w * 0.05 });
  // Correas de cuero y hebillas doradas
  for (const l of [-1, 1]) {
    e.caja(c, l * w * 0.24 - w * 0.055, -h * 0.24, w * 0.11, h * 0.56, w * 0.04, "#7a4a32", { plano: true, grosor: g * 0.7 });
    e.caja(c, l * w * 0.24 - w * 0.075, h * 0.14, w * 0.15, w * 0.13, w * 0.03, ORO, { plano: true, grosor: g * 0.65 });
  }
  c.restore();
}

// Nieve cayendo en toda la pantalla, con tres tamaños y balanceo suave.
// fuerza: 0..1 densidad; viento: inclinación lateral; yMax: hasta dónde cae.
export function nieve(c, t, { fuerza = 1, opacidad = 0.88, semilla = 0, viento = 0.16, yMax = 2200 } = {}) {
  if (fuerza <= 0.01 || opacidad <= 0.01) return;
  const n = Math.round(COPOS.length * p.limita(fuerza, 0, 1));
  const alfas = [0.48, 0.72, 0.96];
  c.save();
  for (let capa = 0; capa < 3; capa++) {
    c.beginPath();
    c.fillStyle = p.alfa("#ffffff", opacidad * alfas[capa]);
    for (let i = 0; i < n; i++) {
      const f = COPOS[i];
      if (f.capa !== capa) continue;
      const y = ((f.y + t * f.v + semilla * 137) % yMax) - 100;
      const x = ((f.x + t * f.v * viento + Math.sin(t * 1.4 + f.onda + semilla) * f.amp + 1600) % 1600) - 260;
      c.moveTo(x + f.r, y);
      c.arc(x, y, f.r, 0, Math.PI * 2);
    }
    c.fill();
  }
  c.restore();
}

// Nube de vaho en el frío que sale de (x, y) hacia dir (+1 derecha, -1 izquierda).
// u: avance de 0 a 1 (nace, crece y se desvanece).
export function nubeVaho(c, x, y, w, u, { dir = 1 } = {}) {
  const k = p.limita(u, 0, 1);
  if (k <= 0.01 || k >= 0.99) return;
  const op = Math.sin(k * Math.PI) * 0.88;
  const s = w * (0.35 + 0.75 * p.llega(k));
  const px = x + dir * w * 0.85 * k, py = y - w * 0.25 * k;
  c.save();
  c.globalAlpha *= op;
  p.nube(c, px, py, s, s * 0.56);
  c.fillStyle = "#e8f4ff";
  c.fill();
  c.lineWidth = 4;
  c.strokeStyle = p.alfa("#9ab5d1", 0.7);
  c.stroke();
  c.restore();
}

// Nube de bultos para humo del carbón o polvo.
// k: expansión 0..1; r: radio final.
export function nubeHumo(c, x, y, r, t, { k = 1, color = "#6d7488", colorSombra = "#484d60", opacidad = 1 } = {}) {
  if (k <= 0.02 || r <= 1 || opacidad <= 0.01) return;
  const R = r * k;
  e.objeto(c, (c) => {
    e.pieza(c, (g) => {
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + t * 0.35;
        const d = R * (0.56 + 0.08 * Math.sin(t * 4 + i * 2.1));
        const b = R * (0.34 + 0.05 * Math.cos(t * 3.5 + i * 1.7));
        const bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d * 0.78;
        g.moveTo(bx + b, by);
        g.arc(bx, by, b, 0, Math.PI * 2);
      }
      g.moveTo(x + R * 0.62, y);
      g.arc(x, y, R * 0.62, 0, Math.PI * 2);
    }, [color, colorSombra], { grosor: 7, sombraEn: Math.max(8, R * 0.08) });
  }, { opacidad });
}

// El lazo dorado estrella del vídeo (pista clave en escenas 05 y 09): se abre como una flor con destellos.
// x, y: centro del nudo; w: ancho total abierto; abre: 0..1 apertura floral; destellos: 0..1 intensidad de brillos.
export function lazoDorado(c, x, y, w, { abre = 1, t = 0, destellos = 1, ang = 0 } = {}) {
  const a = p.limita(abre, 0, 1.15);
  if (w <= 2) return;
  const s = w * (0.28 + 0.72 * p.llega(p.limita(a, 0, 1)));
  const g = Math.max(3, Math.min(8, w * 0.02));
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  // Cintas colgantes con corte en pico
  const largoCola = s * (0.48 + 0.16 * p.limita(a, 0, 1));
  for (const l of [-1, 1]) {
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(l * s * 0.05, s * 0.04);
      q.quadraticCurveTo(l * s * 0.28, largoCola * 0.45, l * s * 0.44, largoCola);
      q.lineTo(l * s * 0.29, largoCola * 0.84);
      q.lineTo(l * s * 0.19, largoCola * 1.05);
      q.quadraticCurveTo(l * s * 0.11, largoCola * 0.55, 0, s * 0.08);
      q.closePath();
    }, [ORO, ORO_OSC], { grosor: g, sombraEn: Math.max(5, s * 0.03) });
  }
  // Pétalos traseros de flor (se despliegan en abanico con `abre`)
  const nPetalos = 6;
  const flor = p.llega(p.limita(a, 0, 1));
  for (let i = 0; i < nPetalos; i++) {
    const baseAng = (i / nPetalos) * Math.PI * 2 + Math.PI / 6;
    const giro = baseAng * (0.35 + 0.65 * flor) + Math.sin(t * 2.2 + i) * 0.03;
    const largo = s * (0.22 + 0.25 * flor);
    const ancho = s * (0.1 + 0.09 * flor);
    c.save();
    c.rotate(giro);
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(0, 0);
      q.bezierCurveTo(largo * 0.42, -ancho, largo * 1.05, -ancho * 0.8, largo, 0);
      q.bezierCurveTo(largo * 1.05, ancho * 0.8, largo * 0.42, ancho, 0, 0);
      q.closePath();
    }, [i % 2 ? "#ffbe26" : ORO, ORO_OSC], { grosor: g * 0.9, sombraEn: Math.max(4, s * 0.025) });
    c.restore();
  }
  // Dos orejas principales grandes de lazo mariposa
  for (const l of [-1, 1]) {
    c.save();
    c.scale(l, 1);
    c.rotate(-0.18 + 0.12 * (1 - flor));
    const lw = s * (0.34 + 0.2 * flor), lh = s * (0.2 + 0.12 * flor);
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(0, 0);
      q.bezierCurveTo(lw * 0.36, -lh * 1.25, lw * 1.05, -lh * 0.85, lw, 0);
      q.bezierCurveTo(lw * 1.05, lh * 0.85, lw * 0.36, lh * 1.25, 0, 0);
      q.closePath();
    }, [ORO_CLARO, ORO_OSC], { grosor: g, sombraEn: Math.max(6, s * 0.035) });
    // Pliegue interior brillante
    c.fillStyle = "#c97d0e";
    p.ovalo(c, lw * 0.36, lh * 0.04, lw * 0.2, lh * 0.22, -0.15);
    c.fill();
    c.strokeStyle = "#fff8cf";
    c.lineWidth = Math.max(2, s * 0.022);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(lw * 0.22, -lh * 0.34);
    c.quadraticCurveTo(lw * 0.56, -lh * 0.52, lw * 0.82, -lh * 0.18);
    c.stroke();
    c.restore();
  }
  // Nudo central almohadillado
  e.pieza(c, (q) => p.rectRedondo(q, -s * 0.145, -s * 0.13, s * 0.29, s * 0.26, s * 0.09), [ORO, ORO_OSC], { grosor: g, sombraEn: Math.max(4, s * 0.025) });
  c.fillStyle = "#fff7c8";
  p.ovalo(c, -s * 0.04, -s * 0.045, s * 0.055, s * 0.032, -0.3);
  c.fill();
  // Destellos alrededor al abrirse
  if (destellos > 0.05 && flor > 0.25) {
    const chispas = [
      [-0.58, -0.34, 0.11, 0],
      [0.62, -0.3, 0.13, 1.3],
      [0.04, -0.56, 0.09, 2.4],
      [-0.52, 0.28, 0.08, 3.8],
      [0.56, 0.24, 0.1, 4.9],
    ];
    for (const [dx, dy, kr, fase] of chispas) {
      const pulso = 0.55 + 0.45 * Math.sin(t * 7 + fase);
      destello4(c, dx * s, dy * s, s * kr * pulso * p.rango(flor, 0.25, 0.85), { opacidad: destellos });
    }
  }
  c.restore();
}

// Caja de regalo festiva.
// x, y: centro de la BASE; w: ancho del cuerpo; h: alto del cuerpo (sin tapa).
// tapaAbre: 0 cerrada, 1 abierta/levantada; tapaDesp: [dx, dy] extra; angTapa: inclinación de la tapa.
// dentro(c, info): función opcional que dibuja lo que sale de la caja (carbón, humo, lista) entre el fondo y el frente.
export function cajaRegalo(c, x, y, w, h, {
  colorPapel = ROJO_NAV,
  colorSombra = "#aa2432",
  colorCinta = ORO,
  tapaAbre = 0,
  tapaDesp = [0, 0],
  angTapa = 0,
  conLazo = false,
  abreLazo = 1,
  t = 0,
  destellos = 1,
  patron = "puntos",
  dentro = null,
} = {}) {
  const g = Math.max(4, Math.min(8, w * 0.022));
  const cintaW = Math.max(16, w * 0.15);
  const topY = y - h;
  const altoTapa = Math.max(24, h * 0.22);

  // Interior oscuro cuando la tapa se levanta
  if (tapaAbre > 0.01) {
    e.pieza(c, (q) => p.rectRedondo(q, x - w / 2, topY - h * 0.14, w, h * 0.26, 12), ["#4d141e", "#360c13"], { plano: true, grosor: g });
    c.save();
    p.rectRedondo(c, x - w * 0.46, topY - h * 0.1, w * 0.92, h * 0.2, 8);
    c.fillStyle = "#2b0910";
    c.fill();
    c.restore();
    if (dentro) dentro(c, { x, y, w, h, bocaY: topY });
  }

  // Cuerpo frontal de la caja
  e.objeto(c, (c) => {
    const cuerpo = (q) => p.rectRedondo(q, x - w / 2, topY, w, h, Math.min(20, w * 0.04));
    e.pieza(c, cuerpo, [colorPapel, colorSombra], { grosor: g, sombraEn: Math.max(10, w * 0.045) });
    // Estampado sutil del papel (puntos o rayas diagonales)
    c.save();
    cuerpo(c);
    c.clip();
    if (patron === "puntos") {
      c.fillStyle = p.alfa("#ffffff", 0.2);
      const paso = Math.max(34, w * 0.16);
      for (let row = 0; row * paso < h + paso; row++) {
        for (let col = -1; col * paso < w + paso; col++) {
          const px = x - w / 2 + col * paso + (row % 2 ? paso / 2 : 0);
          const py = topY + row * paso;
          p.circulo(c, px, py, Math.max(4, w * 0.022));
          c.fill();
        }
      }
    } else if (patron === "rayas") {
      c.strokeStyle = p.alfa("#ffffff", 0.18);
      c.lineWidth = Math.max(8, w * 0.045);
      const paso = Math.max(36, w * 0.16);
      for (let d = -h; d < w + h; d += paso) {
        c.beginPath();
        c.moveTo(x - w / 2 + d, topY - 10);
        c.lineTo(x - w / 2 + d - h * 0.55, y + 10);
        c.stroke();
      }
    }
    // Borde sombreado arriba bajo la tapa
    c.fillStyle = p.alfa("#1f1b3d", 0.16);
    c.fillRect(x - w / 2, topY, w, altoTapa * 0.28);
    c.restore();
    // Cinta vertical central
    e.caja(c, x - cintaW / 2, topY, cintaW, h, 4, [colorCinta, p.oscurece(colorCinta, 0.2)], { grosor: g * 0.85, sombraEn: cintaW * 0.22 });
  });

  // Tapa (encima si cerrada, elevada y girada si abierta)
  const lw = w * 1.07;
  const lx = x + tapaDesp[0];
  const ly = topY - h * 0.05 - tapaAbre * h * 0.62 + tapaDesp[1];
  e.objeto(c, (c) => {
    c.save();
    c.translate(lx, ly);
    c.rotate(angTapa);
    e.caja(c, -lw / 2, -altoTapa * 0.22, lw, altoTapa, Math.min(18, w * 0.04), [p.aclara(colorPapel, 0.06), colorSombra], { grosor: g, sombraEn: Math.max(8, w * 0.032) });
    e.caja(c, -cintaW * 0.53, -altoTapa * 0.24, cintaW * 1.06, altoTapa * 1.04, 4, [colorCinta, p.oscurece(colorCinta, 0.2)], { grosor: g * 0.85, sombraEn: cintaW * 0.2 });
    if (conLazo) {
      lazoDorado(c, 0, -altoTapa * 0.25, w * 0.92, { abre: abreLazo, t, destellos });
    }
    c.restore();
  });
}

// Regalo pésimamente envuelto para el final: papel kraft arrugado, roto en una esquina, cinco tiras de cinta y sin lazo.
// x, y: centro; w, h: ancho y alto.
export function regaloFeo(c, x, y, w, h, { ang = 0 } = {}) {
  const g = Math.max(4, Math.min(7, w * 0.025));
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Cuerpo deformado y arrugado
    const forma = (q) => p.poligonoRedondo(q, [
      [-w * 0.49, -h * 0.45],
      [w * 0.08, -h * 0.52],
      [w * 0.51, -h * 0.42],
      [w * 0.46, h * 0.49],
      [-w * 0.04, h * 0.45],
      [-w * 0.52, h * 0.48],
    ], w * 0.05);
    e.pieza(c, forma, ["#c29a6f", "#8f6b46"], { grosor: g, sombraEn: w * 0.06 });
    // Esquina rasgada enseñando la caja roja de debajo
    e.pieza(c, (q) => p.poligono(q, [
      [w * 0.16, -h * 0.49],
      [w * 0.49, -h * 0.42],
      [w * 0.44, -h * 0.12],
      [w * 0.22, -h * 0.26],
    ]), ROJO_NAV, { plano: true, grosor: g * 0.65 });
    // Solapa mal doblada sobresaliendo
    e.pieza(c, (q) => p.poligono(q, [
      [-w * 0.5, -h * 0.3],
      [-w * 0.62, -h * 0.12],
      [-w * 0.48, h * 0.06],
    ]), "#b58b60", { plano: true, grosor: g * 0.7 });
    // Arrugas oscuras de papel
    c.strokeStyle = "#6e4e32";
    c.lineWidth = Math.max(3, w * 0.015);
    c.lineCap = "round";
    for (const [[x0, y0], [x1, y1]] of [
      [[-0.36, -0.2], [0.05, 0.14]],
      [[-0.28, 0.28], [0.24, 0.12]],
      [[0.02, -0.35], [-0.14, 0.02]],
    ]) {
      c.beginPath();
      c.moveTo(x0 * w, y0 * h);
      c.lineTo(x1 * w, y1 * h);
      c.stroke();
    }
    // Cinco tiras torcidas de cinta adhesiva pegadas al azar
    const cintas = [
      [-0.08, -0.1, 1.15, 0.15, -0.45],
      [0.08, 0.06, 1.05, 0.14, 0.62],
      [-0.02, 0.24, 0.96, 0.13, -0.12],
      [0.24, -0.22, 0.72, 0.13, 0.95],
      [-0.28, -0.16, 0.68, 0.12, -1.08],
    ];
    for (const [cx, cy, lw, lh, a] of cintas) {
      c.save();
      c.translate(cx * w, cy * h);
      c.rotate(a);
      c.fillStyle = "rgba(248,242,202,0.88)";
      c.strokeStyle = "rgba(160,145,105,0.75)";
      c.lineWidth = 3;
      p.rectRedondo(c, -(lw * w) / 2, -(lh * h) / 2, lw * w, lh * h, 4);
      c.fill();
      c.stroke();
      c.restore();
    }
    c.restore();
  });
}

// Trozo facetado de carbón con aristas y pequeños destellos minerales.
// x, y: centro; r: radio aproximado.
export function carbon(c, x, y, r, { t = 0, humo = 0, brillos = true } = {}) {
  if (r <= 1) return;
  const g = Math.max(4, Math.min(8, r * 0.055));
  const pts = [
    [-0.95, 0.15],
    [-0.78, -0.58],
    [-0.18, -0.92],
    [0.52, -0.78],
    [0.98, -0.2],
    [0.82, 0.56],
    [0.18, 0.86],
    [-0.58, 0.72],
  ].map(([px, py]) => [x + px * r, y + py * r]);
  e.objeto(c, (c) => {
    e.pieza(c, (q) => p.poligono(q, pts), "#242530", { plano: true, grosor: g });
    // Facetas grises de roca para volumen inmediato
    const facetas = [
      [[pts[1], pts[2], pts[3], [x + 0.08 * r, y - 0.16 * r]], "#4f5368"],
      [[pts[0], pts[1], [x + 0.08 * r, y - 0.16 * r], [x - 0.25 * r, y + 0.28 * r]], "#373a4a"],
      [[pts[3], pts[4], pts[5], [x + 0.22 * r, y + 0.2 * r]], "#1a1b24"],
      [[pts[6], pts[7], [x - 0.25 * r, y + 0.28 * r], [x + 0.22 * r, y + 0.2 * r]], "#2f3140"],
    ];
    for (const [fpts, col] of facetas) {
      c.fillStyle = col;
      p.poligono(c, fpts);
      c.fill();
    }
    if (brillos) {
      c.strokeStyle = p.alfa("#a5b2cc", 0.55);
      c.lineWidth = Math.max(2, r * 0.035);
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(x - 0.52 * r, y - 0.44 * r);
      c.lineTo(x - 0.08 * r, y - 0.68 * r);
      c.moveTo(x + 0.16 * r, y - 0.18 * r);
      c.lineTo(x + 0.42 * r, y - 0.52 * r);
      c.stroke();
    }
  });
  if (humo > 0.02) {
    for (let i = 0; i < 3; i++) {
      const f = (t * 0.55 + i / 3) % 1;
      const hx = x + Math.sin(t * 2.5 + i * 2.2) * r * 0.35;
      const hy = y - r * 0.7 - f * r * 1.6;
      c.save();
      c.globalAlpha *= (1 - f) * 0.55 * humo;
      c.fillStyle = "#5c6173";
      p.circulo(c, hx, hy, r * (0.14 + 0.26 * f));
      c.fill();
      c.restore();
    }
  }
}

// Libreta verde de espiral donde Sam anota los chistes y al final tacha uno.
// x, y: centro; w, h: tamaño; renglones: líneas ya escritas; escribe: 0..1 anima un renglón nuevo; tacha: 0..1 raya roja; pluma: dibuja pluma.
export function libretaVerde(c, x, y, w, h, {
  ang = 0,
  titulo = "SHORT JOKES",
  renglones = 4,
  escribe = 0,
  tacha = 0,
  pluma = false,
} = {}) {
  const g = Math.max(3, Math.min(7, w * 0.022));
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Tapa dura verde
    e.caja(c, -w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 22, [PINO_CLARO, PINO_OSC], { grosor: g, sombraEn: 10 });
    // Hoja crema
    e.caja(c, -w / 2 + 12, -h / 2 + 4, w - 20, h - 8, 12, CREMA, { plano: true, grosor: g * 0.75 });
    // Margen vertical rojo y título
    c.strokeStyle = p.alfa(ROJO_NAV, 0.55);
    c.lineWidth = Math.max(2, w * 0.012);
    c.beginPath();
    c.moveTo(-w * 0.28, -h * 0.46);
    c.lineTo(-w * 0.28, h * 0.44);
    c.stroke();
    c.fillStyle = PINO_OSC;
    c.font = e.letra("fuerte", Math.max(18, Math.round(w * 0.09)));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(titulo, w * 0.06, -h * 0.34);
    // Renglones de la página
    const yIni = -h * 0.19, paso = (h * 0.62) / 5;
    c.strokeStyle = "#b8cce0";
    c.lineWidth = Math.max(2, w * 0.01);
    for (let i = 0; i < 5; i++) {
      const ry = yIni + i * paso;
      c.beginPath();
      c.moveTo(-w * 0.38, ry);
      c.lineTo(w * 0.42, ry);
      c.stroke();
    }
    // Trazos de tinta ya escritos
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    c.lineWidth = Math.max(3, w * 0.02);
    const nEsc = Math.min(5, Math.floor(renglones));
    const dibujaRenglon = (i, u = 1) => {
      const ry = yIni + i * paso - paso * 0.34;
      const x0 = -w * 0.22, x1 = x0 + w * (0.48 + ((i * 17) % 10) * 0.01) * p.limita(u, 0, 1);
      c.beginPath();
      const seg = 6;
      for (let s = 0; s <= seg; s++) {
        const px = p.mezcla(x0, x1, s / seg);
        const py = ry + (s % 2 ? -paso * 0.08 : paso * 0.06);
        if (s === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
      return [x1, ry];
    };
    for (let i = 0; i < nEsc; i++) dibujaRenglon(i, 1);
    let punta = [w * 0.2, yIni + nEsc * paso - paso * 0.34];
    if (escribe > 0.01 && nEsc < 5) punta = dibujaRenglon(nEsc, escribe);
    // Tacha roja sobre el último renglón escrito
    if (tacha > 0.01) {
      const idx = Math.max(0, Math.min(4, nEsc - 1));
      const ry = yIni + idx * paso - paso * 0.32;
      c.strokeStyle = e.color.mal;
      c.lineWidth = Math.max(5, w * 0.036);
      c.beginPath();
      c.moveTo(-w * 0.26, ry);
      c.lineTo(p.mezcla(-w * 0.26, w * 0.4, p.limita(tacha, 0, 1)), ry + 2);
      c.stroke();
    }
    // Anillas de espiral metálica a la izquierda
    for (let i = 0; i < 6; i++) {
      const sy = -h * 0.38 + (h * 0.76 * i) / 5;
      e.caja(c, -w / 2 - 14, sy - h * 0.025, w * 0.14, h * 0.05, h * 0.025, "metal", { plano: true, grosor: g * 0.65 });
    }
    // Pluma apoyada escribiendo
    if (pluma) {
      c.save();
      c.translate(punta[0], punta[1]);
      c.rotate(0.55);
      e.caja(c, -w * 0.035, -h * 0.42, w * 0.07, h * 0.38, w * 0.03, "#2b2f4a", { plano: true, grosor: g * 0.7 });
      e.pieza(c, (q) => p.poligono(q, [[-w * 0.035, -h * 0.05], [w * 0.035, -h * 0.05], [0, 2]]), ORO, { plano: true, grosor: g * 0.6 });
      c.restore();
    }
    c.restore();
  });
}

// Portacinta adhesiva amarillo con su rueda y cola de cinta opcional.
// x, y: centro; r: radio del rollo; cola: largo de la tira que sobresale.
export function cintaAdhesiva(c, x, y, r, { ang = 0, cola = 0 } = {}) {
  const g = Math.max(3, Math.min(7, r * 0.09));
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    if (cola > 2) {
      c.fillStyle = "rgba(248,242,202,0.85)";
      c.strokeStyle = "rgba(155,140,100,0.8)";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(r * 0.2, -r * 0.62);
      c.quadraticCurveTo(r * 0.6 + cola * 0.5, -r * 0.9, r * 0.8 + cola, -r * 0.35);
      c.lineTo(r * 0.8 + cola, -r * 0.12);
      c.quadraticCurveTo(r * 0.6 + cola * 0.5, -r * 0.65, r * 0.2, -r * 0.38);
      c.closePath();
      c.fill();
      c.stroke();
    }
    // Rollo exterior amarillo
    e.bola(c, 0, 0, r, [ORO, ORO_OSC], { grosor: g, sombraEn: r * 0.12 });
    // Cinta translúcida enrollada
    e.bola(c, 0, 0, r * 0.68, "#ede4b8", { plano: true, grosor: g * 0.7 });
    // Núcleo hueco gris oscuro
    e.bola(c, 0, 0, r * 0.34, "#5d6580", { plano: true, grosor: g * 0.65 });
    // Diente cortador metálico
    e.caja(c, r * 0.55, -r * 0.2, r * 0.48, r * 0.44, r * 0.08, "metal", { plano: true, grosor: g * 0.7 });
    c.restore();
  });
}

// Hoja de «NAUGHTY LIST» con renglones, caritas opcionales y firma animada.
// x, y: centro; w, h: tamaño; firma: 0..1 dibuja la rúbrica de tinta.
export function hojaLista(c, x, y, w, h, {
  ang = 0,
  titulo = "NAUGHTY LIST",
  renglones = 6,
  conCaras = false,
  firma = 0,
  color = CREMA,
} = {}) {
  const g = Math.max(3, Math.min(7, w * 0.015));
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    e.caja(c, -w / 2, -h / 2, w, h, Math.min(20, w * 0.03), [color, p.oscurece(color, 0.09)], { grosor: g, sombraEn: Math.max(8, w * 0.025) });
    // Cabecera roja festiva
    c.fillStyle = ROJO_NAV;
    c.font = e.letra("fuerte", Math.max(20, Math.round(w * 0.092)));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(titulo, 0, -h * 0.36);
    c.strokeStyle = ROJO_NAV;
    c.lineWidth = Math.max(3, w * 0.01);
    c.beginPath();
    c.moveTo(-w * 0.38, -h * 0.29);
    c.lineTo(w * 0.38, -h * 0.29);
    c.stroke();
    // Renglones
    const yIni = -h * 0.19, altoZona = h * 0.48, paso = altoZona / Math.max(1, renglones);
    c.strokeStyle = "#2e2b42";
    c.lineWidth = Math.max(3, w * 0.014);
    c.lineCap = "round";
    for (let i = 0; i < renglones; i++) {
      const ry = yIni + i * paso;
      const rw = w * (0.46 + ((i * 19) % 14) * 0.012);
      c.beginPath();
      c.moveTo(-w * 0.36, ry);
      c.lineTo(-w * 0.36 + rw, ry);
      c.stroke();
      if (conCaras) {
        const cx = w * 0.32, cr = Math.max(8, paso * 0.28);
        p.circulo(c, cx, ry, cr);
        c.fillStyle = ORO;
        c.fill();
        c.lineWidth = 2.5;
        c.strokeStyle = e.color.contorno;
        c.stroke();
        c.beginPath();
        c.arc(cx, ry + cr * 0.1, cr * 0.48, 0.15, Math.PI - 0.15);
        c.stroke();
      }
    }
    // Línea de firma
    const yFir = h * 0.34;
    c.strokeStyle = "#948c7e";
    c.lineWidth = Math.max(2, w * 0.008);
    c.setLineDash([8, 8]);
    c.beginPath();
    c.moveTo(-w * 0.3, yFir);
    c.lineTo(w * 0.32, yFir);
    c.stroke();
    c.setLineDash([]);
    // Firma animada en rojo/tinta oscura
    if (firma > 0.01) {
      const tr = [
        [-0.28, -0.02], [-0.19, -0.09], [-0.14, 0.02], [-0.04, -0.06],
        [0.02, 0.01], [0.1, -0.08], [0.16, 0.0], [0.29, -0.02],
      ];
      const n = tr.length - 1, pos = p.limita(firma, 0, 1) * n, entero = Math.floor(pos), frac = pos - entero;
      c.strokeStyle = "#1d2559";
      c.lineWidth = Math.max(5, w * 0.022);
      c.lineJoin = "round";
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(tr[0][0] * w, yFir + tr[0][1] * h);
      for (let i = 1; i <= entero; i++) c.lineTo(tr[i][0] * w, yFir + tr[i][1] * h);
      if (entero < n) {
        c.lineTo(p.mezcla(tr[entero][0], tr[entero + 1][0], frac) * w, yFir + p.mezcla(tr[entero][1], tr[entero + 1][1], frac) * h);
      }
      c.stroke();
    }
    c.restore();
  });
}

// Reloj de pared redondo (para las 40 minutos girando en la escena 04).
// x, y: centro; r: radio; horas, minutos: ángulos en unidades de reloj.
export function reloj(c, x, y, r, { horas = 10, minutos = 10 } = {}) {
  const g = Math.max(4, Math.min(8, r * 0.06));
  e.objeto(c, (c) => {
    e.bola(c, x, y, r, [ROJO_NAV, "#9e202c"], { grosor: g, sombraEn: r * 0.09 });
    e.bola(c, x, y, r * 0.84, CREMA, { plano: true, grosor: g * 0.65 });
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      c.lineWidth = i % 3 ? r * 0.04 : r * 0.075;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r * 0.64, y + Math.sin(a) * r * 0.64);
      c.lineTo(x + Math.cos(a) * r * 0.77, y + Math.sin(a) * r * 0.77);
      c.stroke();
    }
    const ah = ((horas % 12) / 12) * Math.PI * 2 - Math.PI / 2;
    const am = ((minutos % 60) / 60) * Math.PI * 2 - Math.PI / 2;
    c.strokeStyle = e.color.contorno;
    c.lineWidth = r * 0.095;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(ah) * r * 0.42, y + Math.sin(ah) * r * 0.42);
    c.stroke();
    c.lineWidth = r * 0.065;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(am) * r * 0.62, y + Math.sin(am) * r * 0.62);
    c.stroke();
    e.bola(c, x, y, r * 0.09, ORO, { plano: true, grosor: g * 0.5 });
  });
}

// Cronómetro mecánico grande con corona superior y sector que se ilumina al llegar a la marca (escala de 12 s para que el 9 luzca enorme).
// x, y: centro; r: radio; segundos: aguja (0..12); texto: número opcional en la esfera; clavado: 0..1 cambia el sector a verde.
export function cronometro(c, x, y, r, { segundos = 0, escala = 12, clavado = 0, texto = null } = {}) {
  const g = Math.max(4, Math.min(8, r * 0.05));
  const u = p.limita(segundos / escala, 0, 1);
  e.objeto(c, (c) => {
    // Botón lateral de puesta a cero y corona superior con anilla
    c.save();
    c.translate(x, y);
    c.save();
    c.rotate(0.65);
    e.caja(c, -r * 0.14, -r * 1.24, r * 0.28, r * 0.26, r * 0.06, "metal", { plano: true, grosor: g * 0.75 });
    c.restore();
    e.trazo(c, (q) => { q.beginPath(); q.arc(0, -r * 1.32, r * 0.18, 0, Math.PI * 2); }, { papel: e.color.contorno, grosor: r * 0.11 });
    e.trazo(c, (q) => { q.beginPath(); q.arc(0, -r * 1.32, r * 0.18, 0, Math.PI * 2); }, { papel: "metal", grosor: r * 0.055 });
    e.caja(c, -r * 0.22, -r * 1.2, r * 0.44, r * 0.24, r * 0.08, [ORO, ORO_OSC], { plano: true, grosor: g * 0.8 });
    // Caja metálica y esfera
    e.bola(c, 0, 0, r, "metal", { grosor: g, sombraEn: r * 0.09 });
    e.bola(c, 0, 0, r * 0.84, CREMA, { plano: true, grosor: g * 0.7 });
    // Sector barrido
    if (u > 0.005) {
      c.fillStyle = p.mezclaColor("#ffd5d5", "#a8f0c2", p.limita(clavado, 0, 1));
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r * 0.78, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2);
      c.closePath();
      c.fill();
    }
    // Marcas del dial (0/12 arriba, 3 derecha, 6 abajo, 9 izquierda)
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      c.lineWidth = i % 3 ? r * 0.032 : r * 0.068;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * (i % 3 ? 0.67 : 0.6), Math.sin(a) * r * (i % 3 ? 0.67 : 0.6));
      c.lineTo(Math.cos(a) * r * 0.79, Math.sin(a) * r * 0.79);
      c.stroke();
    }
    // Texto de segundos clave
    if (texto !== null) {
      c.fillStyle = clavado > 0.3 ? PINO_OSC : e.color.contorno;
      c.font = e.letra("fuerte", Math.round(r * 0.48));
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(texto), 0, r * 0.34);
    }
    // Aguja
    const ang = -Math.PI / 2 + u * Math.PI * 2;
    c.strokeStyle = e.color.contorno;
    c.lineWidth = r * 0.08;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(ang) * r * 0.68, Math.sin(ang) * r * 0.68);
    c.stroke();
    c.strokeStyle = e.color.mal;
    c.lineWidth = r * 0.04;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(ang) * r * 0.68, Math.sin(ang) * r * 0.68);
    c.stroke();
    e.bola(c, 0, 0, r * 0.1, e.color.contorno, { plano: true, sinBorde: true });
    e.bola(c, 0, 0, r * 0.045, ORO, { plano: true, sinBorde: true });
    c.restore();
  });
}

// Hilera de bombillas de Navidad colgando entre (x0, y0) y (x1, y1) con comba vertical.
export function lucesNavidad(c, x0, y0, x1, y1, comba, t, {
  n = 9,
  tam = 18,
  colores = [ROJO_NAV, ORO, "#37c98b", "#3aa0ff", "#f2559a"],
  velocidad = 2.4,
} = {}) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + comba;
  c.save();
  c.strokeStyle = e.color.contorno;
  c.lineWidth = Math.max(5, tam * 0.25);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo(mx, my, x1, y1);
  c.stroke();
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1;
    const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1;
    const col = colores[i % colores.length];
    const brillo = 0.52 + 0.48 * Math.max(0, Math.sin(t * velocidad + i * 1.45));
    // Halo cálido
    const hal = c.createRadialGradient(bx, by + tam * 0.85, 2, bx, by + tam * 0.85, tam * 2.1);
    hal.addColorStop(0, p.alfa(col, 0.52 * brillo));
    hal.addColorStop(1, p.alfa(col, 0));
    c.fillStyle = hal;
    c.beginPath();
    c.arc(bx, by + tam * 0.85, tam * 2.1, 0, Math.PI * 2);
    c.fill();
    // Casquillo y bombilla
    c.fillStyle = "#2b2f4a";
    p.rectRedondo(c, bx - tam * 0.36, by - tam * 0.1, tam * 0.72, tam * 0.52, tam * 0.16);
    c.fill();
    p.ovalo(c, bx, by + tam * 0.9, tam * 0.62, tam * 0.78);
    c.fillStyle = p.mezclaColor(col, "#fffbe0", brillo * 0.45);
    c.fill();
    c.lineWidth = Math.max(3, tam * 0.18);
    c.strokeStyle = e.color.contorno;
    c.stroke();
  }
  c.restore();
}

// Guirnalda gruesa de pino con bayas/bolas rojas y luces entre (x0, y0) y (x1, y1).
export function guirnalda(c, x0, y0, x1, y1, comba, t, { grosor = 46, luces = true } = {}) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + comba;
  c.save();
  // Tira trasera oscura de borde + relleno pino con bultos
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo(mx, my, x1, y1);
  c.strokeStyle = e.color.contorno;
  c.lineWidth = grosor + 14;
  c.stroke();
  c.strokeStyle = PINO_OSC;
  c.lineWidth = grosor;
  c.stroke();
  const nB = Math.max(10, Math.round(Math.hypot(x1 - x0, y1 - y0) / (grosor * 0.8)));
  for (let i = 0; i <= nB; i++) {
    const u = i / nB;
    const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1;
    const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1;
    p.circulo(c, bx, by + (i % 2 ? -6 : 6), grosor * 0.42);
    c.fillStyle = i % 2 ? PINO : PINO_CLARO;
    c.fill();
  }
  // Bolas rojas y doradas intercaladas
  for (let i = 1; i < nB; i += 2) {
    const u = i / nB;
    const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1;
    const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1 + (i % 4 === 1 ? 8 : -4);
    e.bola(c, bx, by, grosor * 0.24, i % 4 === 1 ? ROJO_NAV : ORO, { plano: true, grosor: 4 });
  }
  if (luces) {
    for (let i = 2; i < nB; i += 3) {
      const u = i / nB;
      const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1;
      const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1 + 2;
      const f = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7);
      p.circulo(c, bx, by, grosor * 0.42);
      c.fillStyle = p.alfa("#ffe791", 0.35 * f);
      c.fill();
      p.circulo(c, bx, by, grosor * 0.13);
      c.fillStyle = "#fff8d6";
      c.fill();
    }
  }
  c.restore();
}

// Ventana nevada con cielo según el momento, árboles/nieve fuera, hoja corredera y cortinas.
// x, y: esquina superior izquierda; w, h: tamaño del hueco; momento: "noche" | "tarde" | "amanecer" | "dia".
// abierta: 0..1 sube la hoja inferior (en escena 01). dentro(c, info): se pinta entre el cielo y el marco frontal.
export function ventanaNevada(c, x, y, w, h, t, {
  momento = "noche",
  abierta = 0,
  cortinas = true,
  dentro = null,
} = {}) {
  const m = 22;
  const pal = {
    noche: { c1: "#18234f", c2: "#2c4282", colina: "#dce8ff", pino: "#233c5c", estrella: true },
    tarde: { c1: "#8dc6ea", c2: "#d8eefb", colina: "#ffffff", pino: "#53879b", estrella: false },
    amanecer: { c1: "#ff8c5a", c2: "#ffdfa8", colina: "#fff0e0", pino: "#8c6161", estrella: false },
    dia: { c1: "#6cc2f5", c2: "#c2eaff", colina: "#ffffff", pino: "#4a927d", estrella: false },
  }[momento] || { c1: "#18234f", c2: "#2c4282", colina: "#dce8ff", pino: "#233c5c", estrella: true };

  // Hueco exterior recortado
  c.save();
  p.rectRedondo(c, x, y, w, h, 14);
  c.clip();
  const grad = c.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, pal.c1);
  grad.addColorStop(1, pal.c2);
  c.fillStyle = grad;
  c.fillRect(x, y, w, h);
  if (pal.estrella) {
    c.fillStyle = "#fff8dc";
    for (let i = 0; i < 12; i++) {
      const sx = x + ((i * 83 + 29) % w), sy = y + ((i * 59 + 17) % (h * 0.45));
      p.circulo(c, sx, sy, 2 + (i % 3) * 1.4 + Math.sin(t * 2.8 + i) * 0.8);
      c.fill();
    }
    // Luna creciente
    p.circulo(c, x + w * 0.78, y + h * 0.16, w * 0.08);
    c.fillStyle = "#fff3b8";
    c.fill();
    p.circulo(c, x + w * 0.74, y + h * 0.145, w * 0.068);
    c.fillStyle = pal.c1;
    c.fill();
  }
  // Colina nevada y pinos fuera
  c.fillStyle = pal.colina;
  c.beginPath();
  c.ellipse(x + w * 0.25, y + h * 0.96, w * 0.65, h * 0.22, 0, Math.PI, 0);
  c.ellipse(x + w * 0.8, y + h * 0.98, w * 0.62, h * 0.26, 0, Math.PI, 0);
  c.lineTo(x + w + 20, y + h + 20);
  c.lineTo(x - 20, y + h + 20);
  c.closePath();
  c.fill();
  for (const [tx, th] of [[0.18, 0.24], [0.82, 0.28], [0.64, 0.2]]) {
    const px = x + tx * w, py = y + h * 0.78, ph = h * th, pw = ph * 0.36;
    c.fillStyle = pal.pino;
    p.poligono(c, [[px, py - ph], [px - pw, py], [px + pw, py]]);
    c.fill();
    c.fillStyle = "#f4f9ff";
    p.poligono(c, [[px, py - ph], [px - pw * 0.42, py - ph * 0.58], [px + pw * 0.42, py - ph * 0.58]]);
    c.fill();
  }
  // Copos dentro de la ventana
  c.fillStyle = p.alfa("#ffffff", 0.9);
  c.beginPath();
  for (const f of COPOS_VENT) {
    const fx = x + ((f.x + Math.sin(t * 1.2 + f.f) * 0.03 + 1) % 1) * w;
    const fy = y + ((f.y + t * f.v) % 1) * h;
    c.moveTo(fx + f.r, fy);
    c.arc(fx, fy, f.r, 0, Math.PI * 2);
  }
  c.fill();

  // Hoja corredera inferior (sube con `abierta`)
  const yHoja = y + h * 0.48 - abierta * h * 0.42;
  c.strokeStyle = "#f4ecd8";
  c.lineWidth = 14;
  c.strokeRect(x + 12, yHoja, w - 24, h * 0.52);
  c.fillStyle = "#f4ecd8";
  c.fillRect(x + w / 2 - 7, y + 6, 14, h * 0.5);
  c.fillRect(x + w / 2 - 7, yHoja, 14, h * 0.52);
  // Nieve acumulada en esquinas de los cristales
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.ellipse(x + w * 0.16, y + h - 8, w * 0.22, 26, 0, Math.PI, 0);
  c.ellipse(x + w * 0.84, y + h - 8, w * 0.24, 30, 0, Math.PI, 0);
  c.fill();
  // Si hay alguien saliendo por la ventana abierta
  if (dentro) dentro(c, { x, y, w, h, yHoja });
  // Reflejo diagonal sutil en el cristal superior
  c.fillStyle = "rgba(255,255,255,0.14)";
  p.poligono(c, [[x + w * 0.1, y], [x + w * 0.28, y], [x + w * 0.06, y + h * 0.46], [x - w * 0.04, y + h * 0.46]]);
  c.fill();
  c.restore();

  // Marco de madera y alféizar con nieve
  e.trazo(c, (q) => p.rectRedondo(q, x, y, w, h, 14), { papel: e.color.contorno, grosor: 28 });
  e.trazo(c, (q) => p.rectRedondo(q, x, y, w, h, 14), { papel: MADERA_CLARA, grosor: 14 });
  e.caja(c, x - m, y + h - 10, w + m * 2, 36, 12, [MADERA_CLARA, MADERA_OSC], { grosor: 7, sombraEn: 9 });
  // Copo acumulado sobre el borde del alféizar
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(x - 10, y + h - 4);
    q.quadraticCurveTo(x + w * 0.2, y + h - 28, x + w * 0.42, y + h - 6);
    q.quadraticCurveTo(x + w * 0.72, y + h - 24, x + w + 10, y + h - 4);
    q.closePath();
  }, "#ffffff", { plano: true, grosor: 5 });

  // Cortinas laterales
  if (cortinas) {
    e.caja(c, x - 56, y - 34, w + 112, 22, 11, MADERA_OSC, { plano: true, grosor: 6 });
    for (const l of [0, 1]) {
      const s = l ? -1 : 1;
      const cx = l ? x + w + 42 : x - 42;
      e.pieza(c, (q) => {
        q.beginPath();
        q.moveTo(cx, y - 22);
        q.lineTo(cx + s * 108, y - 22);
        q.quadraticCurveTo(cx + s * (82 + 5 * Math.sin(t * 1.8 + l)), y + h * 0.48, cx + s * 46, y + h * 0.92);
        q.lineTo(cx + s * 10, y + h * 0.92);
        q.quadraticCurveTo(cx + s * 28, y + h * 0.52, cx, y - 22);
        q.closePath();
      }, [ROJO_NAV, "#9e202c"], { grosor: 7, sombraEn: 12 });
    }
  }
}

// Árbol de Navidad lleno de adornos, espumillón, luces y estrella dorada.
// x, baseY: centro de la base en el suelo; alto: altura total hasta la punta de la estrella; regalos: pinta cajas pequeñas a los pies.
export function arbolNavidad(c, x, baseY, alto, t, {
  estrella = true,
  regalos = false,
  sombraBase = true,
  semilla = 1,
} = {}) {
  const wMax = alto * 0.62;
  const g = Math.max(5, Math.min(8, alto * 0.008));
  if (sombraBase) sombra(c, x, baseY + 6, wMax * 0.55, { opacidad: 0.25 });
  // Faldón rojo bajo el árbol y tronco
  e.pieza(c, (q) => p.ovalo(q, x, baseY, wMax * 0.42, alto * 0.055), [ROJO_NAV, "#9e202c"], { plano: true, grosor: g });
  e.caja(c, x - wMax * 0.08, baseY - alto * 0.14, wMax * 0.16, alto * 0.15, 10, [MADERA, MADERA_OSC], { grosor: g, sombraEn: 10 });

  // Cuatro pisos de ramas frondosas (de abajo arriba)
  const pisos = [
    [0.12, 0.42, 0.52],
    [0.32, 0.58, 0.43],
    [0.5, 0.74, 0.33],
    [0.68, 0.93, 0.22],
  ];
  for (let i = 0; i < pisos.length; i++) {
    const [b0, b1, kw] = pisos[i];
    const yBot = baseY - alto * b0, yTop = baseY - alto * b1, rw = wMax * kw;
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(x, yTop);
      q.quadraticCurveTo(x + rw * 0.58, p.mezcla(yTop, yBot, 0.55), x + rw, yBot - alto * 0.015);
      // Ondas festoneadas abajo
      for (let k = 0; k < 4; k++) {
        const x1 = x + rw - (rw * 2 * (k + 1)) / 4;
        const xm = x1 + rw / 4;
        q.quadraticCurveTo(xm, yBot + alto * 0.042, x1, yBot - (k === 3 ? alto * 0.015 : 0));
      }
      q.quadraticCurveTo(x - rw * 0.58, p.mezcla(yTop, yBot, 0.55), x, yTop);
      q.closePath();
    }, [i % 2 ? PINO_CLARO : PINO, PINO_OSC], { grosor: g, sombraEn: Math.max(12, wMax * 0.03) });
    // Espumillón dorado en curva
    if (i < 3) {
      c.save();
      c.strokeStyle = ORO;
      c.lineWidth = Math.max(6, alto * 0.012);
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(x - rw * 0.68, p.mezcla(yTop, yBot, 0.62));
      c.quadraticCurveTo(x, yBot - alto * 0.02, x + rw * 0.68, p.mezcla(yTop, yBot, 0.45));
      c.stroke();
      c.restore();
    }
  }
  // Bolas de colores con brillo
  const bolas = [
    [-0.24, 0.22, ROJO_NAV], [0.16, 0.2, ORO], [0.34, 0.27, "#3aa0ff"], [-0.04, 0.3, "#f2559a"],
    [-0.22, 0.41, ORO], [0.06, 0.42, ROJO_NAV], [0.27, 0.46, "#3aa0ff"],
    [-0.14, 0.59, "#f2559a"], [0.12, 0.58, ORO], [-0.02, 0.72, ROJO_NAV],
    [0.09, 0.75, "#3aa0ff"], [-0.1, 0.81, ORO],
  ];
  const rb = Math.max(8, alto * 0.024);
  for (const [dx, dy, col] of bolas) {
    const bx = x + dx * wMax, by = baseY - dy * alto;
    e.bola(c, bx, by, rb, col, { plano: true, grosor: Math.max(3, g * 0.6) });
    p.circulo(c, bx - rb * 0.28, by - rb * 0.28, rb * 0.28);
    c.fillStyle = "rgba(255,255,255,0.7)";
    c.fill();
  }
  // Lucecitas parpadeando
  const lucesPos = [
    [-0.36, 0.18], [-0.09, 0.22], [0.26, 0.18], [-0.18, 0.35],
    [0.2, 0.36], [-0.04, 0.5], [0.19, 0.53], [-0.18, 0.65], [0.06, 0.68], [-0.06, 0.84],
  ];
  lucesPos.forEach(([dx, dy], i) => {
    const lx = x + dx * wMax, ly = baseY - dy * alto;
    const f = 0.45 + 0.55 * Math.max(0, Math.sin(t * 3.1 + i * 1.9 + semilla));
    p.circulo(c, lx, ly, rb * 1.15);
    c.fillStyle = p.alfa("#ffeb99", 0.48 * f);
    c.fill();
    p.circulo(c, lx, ly, rb * 0.38);
    c.fillStyle = "#fffbe0";
    c.fill();
  });
  // Estrella dorada arriba
  if (estrella) {
    const ey = baseY - alto * 0.945, er = alto * 0.062;
    const brillo = 0.85 + 0.15 * Math.sin(t * 4 + semilla);
    p.circulo(c, x, ey, er * 1.65 * brillo);
    c.fillStyle = p.alfa("#ffe88a", 0.38);
    c.fill();
    e.pieza(c, (q) => p.estrella(q, x, ey, 5, er, er * 0.46), [ORO_CLARO, ORO_OSC], { grosor: g * 0.9, sombraEn: er * 0.16 });
  }
  // Regalos pequeños agrupados a los pies del árbol
  if (regalos) {
    cajaRegalo(c, x - wMax * 0.32, baseY + 18, wMax * 0.28, alto * 0.12, { colorPapel: "#3aa0ff", colorSombra: "#1f7edb", colorCinta: ORO });
    cajaRegalo(c, x + wMax * 0.3, baseY + 22, wMax * 0.25, alto * 0.1, { colorPapel: "#f2559a", colorSombra: "#c42f74", colorCinta: CREMA, patron: "rayas" });
    cajaRegalo(c, x + wMax * 0.05, baseY + 34, wMax * 0.26, alto * 0.095, { colorPapel: "#ffc93c", colorSombra: "#e09a16", colorCinta: ROJO_NAV });
  }
}

// Pared trasera de la cena de Navidad (escenas 01 y 02): rayas azul-teal profundas, zócalo crema, cuadro con corona, guirnalda y ventana nevada.
// ventanaDentro(c, info): opcional, pinta a Sam escapando entre el fondo nevado y el marco de la ventana.
export function cenaPared(c, t, {
  luces = true,
  ventana = VENTANA_CENA,
  ventanaAbierta = 0,
  ventanaDentro = null,
} = {}) {
  // Papel pintado vertical azul petróleo (hace resaltar el verde de Sam, el rojo de la mesa y el azul claro de Teo)
  c.fillStyle = "#2b4d63";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#345b73";
  for (let i = -6; i < 20; i++) c.fillRect(-400 + i * 110, -400, 48, 1750);
  // Zócalo crema y moldura de madera
  c.fillStyle = "#e6dac4";
  c.fillRect(-600, 1230, 2300, 380);
  c.fillStyle = "#d4c3a7";
  for (let i = -4; i < 14; i++) {
    p.rectRedondo(c, -400 + i * 180, 1275, 140, 250, 10);
    c.fill();
  }
  c.fillStyle = MADERA_CLARA;
  c.fillRect(-600, 1215, 2300, 28);
  c.fillStyle = MADERA_OSC;
  c.fillRect(-600, 1243, 2300, 10);
  // Suelo cálido de madera
  c.fillStyle = "#a66d48";
  c.fillRect(-600, 1560, 2300, 860);
  c.fillStyle = "#8a5536";
  for (let i = -4; i < 10; i++) {
    p.poligono(c, [[540 + (i - 3) * 240, 1560], [540 + (i - 3) * 240 + 16, 1560], [540 + (i - 3) * 440 + 26, 2400], [540 + (i - 3) * 440, 2400]]);
    c.fill();
  }
  // Corona navideña colgada en la pared izquierda
  const cx = 210, cy = 830;
  e.trazo(c, (q) => p.circulo(q, cx, cy, 108), { papel: e.color.contorno, grosor: 64 });
  e.trazo(c, (q) => p.circulo(q, cx, cy, 108), { papel: PINO, grosor: 46 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    e.bola(c, cx + Math.cos(a) * 108, cy + Math.sin(a) * 108, 12, i % 2 ? ROJO_NAV : ORO, { plano: true, grosor: 4 });
  }
  // Lazo rojo pequeño en la corona
  e.pieza(c, (q) => p.poligonoRedondo(q, [[cx - 56, cy - 134], [cx, cy - 102], [cx - 56, cy - 72]], 8), ROJO_NAV, { plano: true, grosor: 5 });
  e.pieza(c, (q) => p.poligonoRedondo(q, [[cx + 56, cy - 134], [cx, cy - 102], [cx + 56, cy - 72]], 8), ROJO_NAV, { plano: true, grosor: 5 });
  e.bola(c, cx, cy - 102, 16, "#b82432", { plano: true, grosor: 5 });
  // Cuadro pequeño debajo de la corona
  e.caja(c, 390, 680, 175, 220, 12, MADERA, { plano: true, grosor: 7 });
  e.caja(c, 412, 702, 131, 176, 8, "#f0e3c8", { plano: true, grosor: 4 });
  p.poligono(c, [[477, 735], [435, 835], [519, 835]]);
  c.fillStyle = PINO;
  c.fill();
  // Ventana nevada a la derecha
  ventanaNevada(c, ventana.x, ventana.y, ventana.w, ventana.h, t, {
    momento: "noche",
    abierta: ventanaAbierta,
    cortinas: true,
    dentro: ventanaDentro,
  });
  // Guirnalda con luces por encima (fuera de la franja principal de subtítulos)
  guirnalda(c, -60, 520, 1140, 520, 68, t, { grosor: 42, luces });
  if (luces) lucesNavidad(c, -60, 540, 1140, 540, 88, t, { n: 10, tam: 15 });
}

// Mesa de la cena de Navidad en primer plano (izquierda/centro), con mantel rojo, pavo dorado y dos velas encendidas.
// x, y: esquina superior izquierda de la tabla; w: ancho del mantel.
export function cenaMesa(c, t, { x = -120, y = 1345, w = 780 } = {}) {
  e.objeto(c, (c) => {
    // Patas oscuras visibles bajo el mantel
    e.caja(c, x + w - 95, y + 290, 42, 165, 8, MADERA_OSC, { plano: true, grosor: 7 });
    // Cuerpo de la mesa cubierto por el mantel rojo festivo
    e.pieza(c, (q) => p.rectRedondo(q, x, y, w, 315, 22), [ROJO_NAV, "#9e202c"], { grosor: 8, sombraEn: 24 });
    // Cenefa dorada del mantel
    c.fillStyle = ORO;
    c.fillRect(x + 8, y + 245, w - 16, 18);
    c.fillStyle = CREMA;
    c.fillRect(x + 8, y + 263, w - 16, 16);
    // Superficie superior de la mesa
    e.pieza(c, (q) => p.rectRedondo(q, x - 18, y - 40, w + 36, 98, 28), ["#f04f5b", ROJO_NAV], { grosor: 8, sombraEn: 14 });
    // Camino de mesa crema
    c.fillStyle = CREMA;
    p.rectRedondo(c, x + 150, y - 34, w - 260, 86, 16);
    c.fill();
  });
  // Pavo asado sobre bandeja plateada
  const px = x + w * 0.56, py = y - 10;
  e.objeto(c, (c) => {
    e.pieza(c, (q) => p.ovalo(q, px, py, 148, 34), "metal", { plano: true, grosor: 6 });
    // Muslos cruzados con huesitos blancos
    for (const l of [-1, 1]) {
      e.caja(c, px + l * 84 - 16, py - 58, 32, 46, 12, CREMA, { plano: true, grosor: 5 });
      e.pieza(c, (q) => p.ovalo(q, px + l * 62, py - 42, 42, 26, l * 0.35), ["#b86128", "#873e15"], { grosor: 5, sombraEn: 8 });
    }
    e.pieza(c, (q) => p.ovalo(q, px, py - 44, 102, 58), ["#cc7330", "#944618"], { grosor: 7, sombraEn: 14 });
    p.ovalo(c, px - 26, py - 68, 34, 14, -0.2);
    c.fillStyle = p.alfa("#ffd99c", 0.55);
    c.fill();
  });
  // Dos candelabros con llamas bailando
  for (const [vx, vh, fase] of [[x + w * 0.25, 92, 0], [x + w * 0.85, 80, 1.7]]) {
    const vy = y - 16;
    e.objeto(c, (c) => {
      e.caja(c, vx - 24, vy - 12, 48, 18, 8, ORO, { plano: true, grosor: 5 });
      e.caja(c, vx - 9, vy - vh, 18, vh - 6, 6, CREMA, { plano: true, grosor: 5 });
      const fw = 12 + 3 * Math.sin(t * 10 + fase), fh = 32 + 6 * Math.cos(t * 13 + fase);
      p.circulo(c, vx, vy - vh - fh * 0.5, 44);
      c.fillStyle = p.alfa("#ffcf66", 0.35);
      c.fill();
      e.pieza(c, (q) => {
        q.beginPath();
        q.moveTo(vx, vy - vh - fh);
        q.quadraticCurveTo(vx + fw * 1.4, vy - vh - fh * 0.2, vx, vy - vh + 2);
        q.quadraticCurveTo(vx - fw * 1.4, vy - vh - fh * 0.2, vx, vy - vh - fh);
        q.closePath();
      }, "#ff9a2e", { plano: true, grosor: 4 });
      p.ovalo(c, vx, vy - vh - fh * 0.3, fw * 0.45, fh * 0.3);
      c.fillStyle = "#fff5b8";
      c.fill();
    });
  }
  // Plato y copa delante de Teo
  e.pieza(c, (q) => p.ovalo(q, x + w * 0.37, y + 6, 62, 18), "claro", { plano: true, grosor: 5 });
  e.pieza(c, (q) => p.ovalo(q, x + w * 0.37, y + 4, 42, 11), "#e4eaf5", { plano: true, sinBorde: true });
}

// Salón compartido de la casa (escenas 04, 05, 08, 09, 10 y 11).
// momento: "tarde" | "amanecer" | "dia".
// conArbol, conRegalos, conEscalera, conSofa, conCalendario, conAlfombra: piezas opcionales según la escena.
export function salon(c, t, {
  momento = "dia",
  conArbol = true,
  conRegalos = true,
  conEscalera = false,
  conSofa = false,
  conCalendario = false,
  marcaCal = "25",
  conAlfombra = true,
} = {}) {
  const pal = {
    tarde: { pared: "#f2e5cd", raya: "#e8d6b7", zocalo: "#8ba699", zocalo2: "#738d81", suelo: "#bd8355", tabla: "#a36c43", luz: "#cfe8ff", luzOp: 0.14 },
    amanecer: { pared: "#f7d4b2", raya: "#efc198", zocalo: "#b5856a", zocalo2: "#996c54", suelo: "#b37349", tabla: "#965c36", luz: "#ffb35c", luzOp: 0.32 },
    dia: { pared: "#f7edd7", raya: "#efe0c4", zocalo: "#9ab3a2", zocalo2: "#7e9986", suelo: "#c78e5e", tabla: "#ab7448", luz: "#fff6cc", luzOp: 0.22 },
  }[momento] || { pared: "#f7edd7", raya: "#efe0c4", zocalo: "#9ab3a2", zocalo2: "#7e9986", suelo: "#c78e5e", tabla: "#ab7448", luz: "#fff6cc", luzOp: 0.22 };

  // Pared completa y rayas suaves
  c.fillStyle = pal.pared;
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = pal.raya;
  for (let i = -6; i < 20; i++) c.fillRect(-400 + i * 110, -400, 44, 1750);
  // Zócalo inferior
  c.fillStyle = pal.zocalo;
  c.fillRect(-600, 1220, 2300, 320);
  c.fillStyle = pal.zocalo2;
  c.fillRect(-600, 1205, 2300, 24);
  // Suelo de tablones de madera
  c.fillStyle = pal.suelo;
  c.fillRect(-600, 1515, 2300, 900);
  c.fillStyle = pal.tabla;
  for (let i = -4; i < 10; i++) {
    p.poligono(c, [[540 + (i - 3) * 230, 1515], [540 + (i - 3) * 230 + 16, 1515], [540 + (i - 3) * 430 + 26, 2400], [540 + (i - 3) * 430, 2400]]);
    c.fill();
  }
  // Ventana grande central (deja hueco a la derecha para escalera o reloj)
  ventanaNevada(c, 420, 560, 320, 480, t, { momento, cortinas: true });
  // Haces de luz entrando diagonalmente por la ventana
  c.save();
  c.fillStyle = p.alfa(pal.luz, pal.luzOp);
  p.poligono(c, [[420, 580], [740, 580], [520, 1700], [-60, 1700]]);
  c.fill();
  c.restore();

  // Alfombra grande festiva (centro crema claro para que el regalo rojo destaque de maravilla)
  if (conAlfombra) {
    e.pieza(c, (q) => p.poligonoRedondo(q, [[160, 1530], [920, 1530], [1080, 1790], [0, 1790]], 20), ["#b53744", "#8a2430"], { plano: true, grosor: 6 });
    p.poligonoRedondo(c, [[220, 1555], [860, 1555], [990, 1760], [90, 1760]], 16);
    c.fillStyle = "#f0dfb6";
    c.fill();
    p.poligonoRedondo(c, [[260, 1575], [820, 1575], [930, 1735], [150, 1735]], 12);
    c.strokeStyle = ORO_OSC;
    c.lineWidth = 7;
    c.stroke();
  }

  // Sofá acogedor al fondo (para las escenas de envolver regalos)
  if (conSofa) {
    e.objeto(c, (c) => {
      e.caja(c, 430, 1185, 520, 210, 36, ["#5c7694", "#435870"], { grosor: 7, sombraEn: 16 });
      e.caja(c, 410, 1300, 560, 145, 28, ["#6f8cad", "#4e6785"], { grosor: 7, sombraEn: 14 });
      for (const lx of [398, 930]) e.caja(c, lx, 1250, 62, 200, 28, ["#5c7694", "#435870"], { grosor: 7, sombraEn: 12 });
      // Cojín rojo navideño
      e.pieza(c, (q) => p.rectRedondo(q, 480, 1225, 112, 102, 22), [ROJO_NAV, "#9e202c"], { grosor: 6, sombraEn: 8 });
      // Cojín dorado
      e.pieza(c, (q) => p.rectRedondo(q, 790, 1230, 102, 96, 20), [ORO, ORO_OSC], { grosor: 6, sombraEn: 8 });
    });
  }

  // Escalera de madera a la derecha (la mañana del 25)
  if (conEscalera) {
    e.objeto(c, (c) => {
      const nEsc = 7, x0 = 760, y0 = 1520, pw = 56, ph = 92;
      // Lateral diagonal de la escalera
      e.pieza(c, (q) => p.poligono(q, [[x0, y0 + 25], [x0 + nEsc * pw, y0 - nEsc * ph + 25], [1180, y0 - nEsc * ph + 25], [1180, y0 + 25]]), "#e8dcc6", { plano: true, grosor: 7 });
      // Escalones y contrahuellas
      for (let i = 0; i < nEsc; i++) {
        const sx = x0 + i * pw, sy = y0 - i * ph;
        e.caja(c, sx, sy - ph + 16, 1180 - sx, ph - 16, 4, "#dfd1b8", { plano: true, grosor: 6 });
        e.caja(c, sx - 10, sy - ph, 1190 - sx, 22, 8, [MADERA_CLARA, MADERA_OSC], { plano: true, grosor: 6 });
      }
      // Balaustres y pasamanos
      for (let i = 0; i < nEsc; i += 1) {
        const bx = x0 + i * pw + 24, by = y0 - i * ph - ph;
        e.caja(c, bx - 7, by - 165, 14, 175, 4, "#f4ecdc", { plano: true, grosor: 4 });
      }
      e.trazo(c, (q) => {
        q.beginPath();
        q.moveTo(x0 - 4, y0 - 210);
        q.lineTo(x0 + nEsc * pw + 36, y0 - nEsc * ph - 210);
      }, { papel: e.color.contorno, grosor: 34 });
      e.trazo(c, (q) => {
        q.beginPath();
        q.moveTo(x0 - 4, y0 - 210);
        q.lineTo(x0 + nEsc * pw + 36, y0 - nEsc * ph - 210);
      }, { papel: MADERA_CLARA, grosor: 18 });
      // Poste final redondeado
      e.caja(c, x0 - 18, y0 - 235, 34, 240, 12, [MADERA_CLARA, MADERA_OSC], { plano: true, grosor: 7 });
      e.bola(c, x0 - 1, y0 - 245, 22, ORO, { plano: true, grosor: 6 });
    });
  }

  // Calendario de pared «DEC 25»
  if (conCalendario) {
    const cx = 860, cy = 670;
    e.objeto(c, (c) => {
      e.caja(c, cx - 72, cy - 82, 144, 168, 14, CREMA, { plano: true, grosor: 7 });
      e.caja(c, cx - 72, cy - 82, 144, 48, 12, ROJO_NAV, { plano: true, grosor: 7 });
      c.fillStyle = "#ffffff";
      c.font = e.letra("fuerte", 32);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("DEC", cx, cy - 58);
      c.fillStyle = e.color.contorno;
      c.font = e.letra("fuerte", 74);
      c.fillText(marcaCal, cx, cy + 28);
      // Anillas superiores
      for (const l of [-1, 1]) e.bola(c, cx + l * 38, cy - 82, 10, "metal", { plano: true, grosor: 4 });
    });
  }

  // Árbol de Navidad a la izquierda
  if (conArbol) {
    arbolNavidad(c, ARBOL_SALON.x, ARBOL_SALON.base, ARBOL_SALON.alto, t, { regalos: conRegalos, semilla: 3 });
  }
}
