// Lo que comparten las escenas de «Nuclear alert in an elevator? Never stay inside»:
// personajes, cabina del ascensor, blindaje, freno, hueco en corte, chapa fina, calle con arena radiactiva,
// escalera y puerta BASEMENT, sótano con sus luces, móvil, reloj, chaqueta, bolsa, manta, radio y portal.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// --- Personajes (misma ropa en todas las escenas) ---
export const TEO = { ...p.GENTE.teo };
export const TEO_CAMISETA = { ...p.GENTE.teo, ropa: "#f2f4f8", franja: null };
export const MAMA = { ...p.GENTE.nora, piel: "morena", colorPelo: "#2c2029", pelo: "mono", ropa: "#e86f8c", franja: null, pantalon: "#3b3f63", zapatos: "#6e473b" };
export const SAMIR = { ...p.GENTE.samir };
export const LOLA = { ...p.GENTE.lola };
export const BRUNO = { ...p.GENTE.bruno };

// --- Coordenadas de referencia ---
export const SUELO_CABINA = 1660;
export const SUELO_SOTANO = 1650;
export const SUELO_PORTAL = 1620;
export const BARRA_CABINA_Y = 1150;
export const PUERTA_CABINA = { x0: 230, x1: 730, y0: 730, y1: 1545 };

const ACERO_OSC = "#3e4661";
const ACERO_MED = "#76829e";
const ACERO_CLA = "#c5cfe0";
const HORMIGON = "#6d7380";
const HORMIGON_OSC = "#484e5c";
const MADERA = "#8c573c";

// --- Utilidades precalculadas (deterministas, sin Math.random) ---
const azArena = p.azar("arena-fallout");
const GRANOS_ARENA = Array.from({ length: 95 }, () => ({
  x: azArena.entre(-250, 1380),
  y: azArena.entre(-100, 2100),
  v: azArena.entre(0.65, 1.3),
  r: azArena.entre(4, 11),
  fase: azArena.entre(0, Math.PI * 2),
  tono: azArena.entre(0, 1),
}));

const azMotas = p.azar("motas-base");
const SEMILLA_MOTAS = Array.from({ length: 48 }, () => ({
  u: azMotas.entre(0.08, 0.92),
  v: azMotas.entre(0.08, 0.92),
  r: azMotas.entre(4.5, 9.5),
  fase: azMotas.entre(0, Math.PI * 2),
}));

const azVent = p.azar("ventanas-ciudad");
const EDIFICIOS = [
  // capa lejana
  { x: -40, w: 150, h: 430, c: "#6b88b5", capa: 0 },
  { x: 100, w: 120, h: 520, c: "#5e7aa8", capa: 0 },
  { x: 210, w: 170, h: 390, c: "#7392bd", capa: 0 },
  { x: 370, w: 140, h: 610, c: "#5571a0", capa: 0 },
  { x: 500, w: 165, h: 470, c: "#6785b2", capa: 0 },
  { x: 650, w: 135, h: 560, c: "#5a76a4", capa: 0 },
  { x: 775, w: 165, h: 420, c: "#6d8ab7", capa: 0 },
  { x: 925, w: 185, h: 510, c: "#5c78a6", capa: 0 },
  // capa media
  { x: -20, w: 130, h: 290, c: "#4d6790", capa: 1 },
  { x: 135, w: 145, h: 340, c: "#415a82", capa: 1 },
  { x: 310, w: 115, h: 260, c: "#536e98", capa: 1 },
  { x: 455, w: 155, h: 380, c: "#3f577e", capa: 1 },
  { x: 640, w: 135, h: 310, c: "#4f6a94", capa: 1 },
  { x: 805, w: 150, h: 350, c: "#445d85", capa: 1 },
  { x: 970, w: 140, h: 280, c: "#526d96", capa: 1 },
].map((b) => ({
  ...b,
  ventanas: Array.from({ length: 18 }, (_, i) => ({
    col: i % 3,
    fil: Math.floor(i / 3),
    enc: azVent() > 0.35,
  })),
}));

// Sombra ovalada suave apoyada en el suelo (x, y) de semiancho w.
export function sombra(c, x, y, w, opacidad = 0.24) {
  if (w <= 0) return;
  c.save();
  c.fillStyle = `rgba(31,27,61,${opacidad})`;
  p.ovalo(c, x, y, w, w * 0.16);
  c.fill();
  c.restore();
}

// Convierte segundos a "M:SS" (ej. 600 -> "10:00", 581 -> "9:41").
export function formatoReloj(seg) {
  const s = Math.max(0, Math.round(seg));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

// Delantal de cocina superpuesto a una persona (centrado en pecho). r: objeto devuelto por p.persona.
export function delantal(c, r, alto, color = "#fff9ed") {
  const w = alto * 0.24;
  const topY = r.pecho[1] - alto * 0.02;
  const botY = r.pecho[1] + alto * 0.26;
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(r.pecho[0] - w * 0.34, topY);
    g.lineTo(r.pecho[0] + w * 0.34, topY);
    g.lineTo(r.pecho[0] + w * 0.38, topY + alto * 0.1);
    g.lineTo(r.pecho[0] + w * 0.56, topY + alto * 0.12);
    g.lineTo(r.pecho[0] + w * 0.58, botY);
    g.lineTo(r.pecho[0] - w * 0.58, botY);
    g.lineTo(r.pecho[0] - w * 0.56, topY + alto * 0.12);
    g.lineTo(r.pecho[0] - w * 0.38, topY + alto * 0.1);
    g.closePath();
  }, color, { grosor: Math.max(3, alto * 0.012) });
  // lazos y bolsillo
  e.caja(c, r.pecho[0] - w * 0.24, botY - alto * 0.1, w * 0.48, alto * 0.075, 6, "#e8edf5", { plano: true, grosor: Math.max(2, alto * 0.009) });
}

// Motitas radiactivas verde-amarillo dentro de un rectángulo (x, y, w, h), agrupadas para dibujar rápido.
// cantidad: cuántas pintar (máx 48). opacidad: 0..1. escala: tamaño de cada mota.
export function motitas(c, x, y, w, h, t = 0, { cantidad = 18, opacidad = 1, escala = 1 } = {}) {
  if (opacidad <= 0.01 || w <= 0 || h <= 0) return;
  const n = Math.min(SEMILLA_MOTAS.length, Math.max(0, Math.round(cantidad)));
  c.save();
  // halo suave verde
  c.globalAlpha = 0.35 * opacidad;
  c.fillStyle = "#b8ff38";
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const m = SEMILLA_MOTAS[i];
    const px = x + m.u * w;
    const py = y + m.v * h;
    const pulso = 0.8 + 0.3 * Math.sin(t * 5 + m.fase);
    const R = Math.max(1, m.r * escala * 2.1 * pulso);
    c.moveTo(px + R, py);
    c.arc(px, py, R, 0, Math.PI * 2);
  }
  c.fill();
  // núcleo brillante
  c.globalAlpha = opacidad;
  c.fillStyle = "#e8ff75";
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const m = SEMILLA_MOTAS[i];
    const px = x + m.u * w;
    const py = y + m.v * h;
    const pulso = 0.85 + 0.2 * Math.sin(t * 5 + m.fase);
    const R = Math.max(1, m.r * escala * pulso);
    c.moveTo(px + R, py);
    c.arc(px, py, R, 0, Math.PI * 2);
  }
  c.fill();
  c.restore();
}

// Dos bolsas de compra sujetas por las asas desde (x, y) (pensadas para dibujar en r.manoI o r.manoD).
// escala: 1 = ~180 px de alto. ang: inclinación en radianes.
export function bolsas(c, x, y, escala = 1, { ang = 0 } = {}) {
  const s = Math.max(0.1, escala);
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s, s);
  // Bolsa trasera de red/tela verde con naranjas asomando
  e.trazo(c, (g) => {
    g.beginPath();
    g.moveTo(8, 2);
    g.bezierCurveTo(6, 55, 62, 55, 58, 2);
  }, { papel: "#258c63", grosor: 9 });
  e.bola(c, 22, 62, 22, "#ff8b2e", { grosor: 5 });
  e.bola(c, 50, 66, 20, "#ffad33", { grosor: 5 });
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-4, 62);
    g.lineTo(74, 62);
    g.lineTo(86, 178);
    g.quadraticCurveTo(86, 194, 70, 194);
    g.lineTo(0, 194);
    g.quadraticCurveTo(-16, 194, -14, 178);
    g.closePath();
  }, "#34b881", { grosor: 6 });
  // rejilla sutil de la bolsa verde
  c.strokeStyle = "rgba(31,27,61,0.22)";
  c.lineWidth = 4;
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    c.moveTo(4 + i * 20, 74);
    c.lineTo(0 + i * 22, 184);
  }
  for (let j = 0; j < 3; j++) {
    c.moveTo(-8, 102 + j * 30);
    c.lineTo(78, 102 + j * 30);
  }
  c.stroke();

  // Bolsa delantera de papel kraft con barra de pan y hojas verdes
  e.pieza(c, (g) => p.rectRedondo(g, -68, -6, 26, 78, 12), "#d99d57", { grosor: 5 });
  c.strokeStyle = "#8a5a2b";
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(-62, 10); c.lineTo(-48, 18);
  c.moveTo(-62, 30); c.lineTo(-48, 38);
  c.stroke();
  e.pieza(c, (g) => p.ovalo(g, -20, 26, 14, 30, 0.3), "#4ec95b", { grosor: 5 });
  e.trazo(c, (g) => {
    g.beginPath();
    g.moveTo(-58, 56);
    g.bezierCurveTo(-56, -8, -4, -8, -2, 56);
  }, { papel: "#99653a", grosor: 8 });
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-78, 52);
    g.lineTo(14, 52);
    g.lineTo(22, 188);
    g.quadraticCurveTo(22, 202, 8, 202);
    g.lineTo(-72, 202);
    g.quadraticCurveTo(-86, 202, -84, 188);
    g.closePath();
  }, "#d8a16b", { grosor: 6 });
  // pliegue lateral de papel kraft
  c.fillStyle = "rgba(110,66,28,0.22)";
  p.poligono(c, [[2, 56], [12, 56], [18, 196], [8, 196]]);
  c.fill();
  c.restore();
}

// El reloj digital de cuenta atrás centrado en (x, y) (tamaño base 290 x 132 a escala 1).
// texto: p.ej. "10:00", "9:41", "5:00", "2:00", "24h".
// late: 0..1 añade pulso rojo y leve rebote. alerta: true = rojo, false = verde/ámbar calmo.
// etiqueta: texto corto opcional sobre la esquina (p.ej. "HOURS" o null).
export function reloj(c, x, y, texto, { t = 0, escala = 1, late = 0, alerta = true, etiqueta = null } = {}) {
  const s = Math.max(0.05, escala) * (1 + late * 0.055 * Math.sin(t * 10));
  const w = 292, h = 132;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  e.objeto(c, (c) => {
    // carcasa exterior metálica oscura
    e.caja(c, -w / 2, -h / 2, w, h, 26, "#2c3147", { grosor: 8, sombraEn: 16 });
    // pantalla interior hundida
    e.caja(c, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 16, "#141827", { plano: true, grosor: 5 });
    // brillo sutil de alerta detrás del dígito
    const colLuz = alerta ? "#ff3b4e" : "#37c98b";
    if (alerta) {
      const gr = c.createRadialGradient(0, 0, 14, 0, 0, 130);
      gr.addColorStop(0, p.alfa("#ff3b4e", 0.25 + 0.2 * Math.sin(t * 8) * late));
      gr.addColorStop(1, "rgba(255,59,78,0)");
      c.fillStyle = gr;
      p.rectRedondo(c, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 14);
      c.fill();
    }
    // puntitos/tornillos en esquinas
    c.fillStyle = "#5c6482";
    for (const [dx, dy] of [[-w / 2 + 10, -h / 2 + 10], [w / 2 - 10, -h / 2 + 10], [-w / 2 + 10, h / 2 - 10], [w / 2 - 10, h / 2 - 10]]) {
      p.circulo(c, dx, dy, 3.5);
      c.fill();
    }
    // reflejo diagonal del cristal
    c.save();
    p.rectRedondo(c, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 14);
    c.clip();
    c.fillStyle = "rgba(255,255,255,0.06)";
    p.poligono(c, [[-w / 2, -h / 2], [-20, -h / 2], [-70, h / 2], [-w / 2, h / 2]]);
    c.fill();
    c.restore();
    // texto digital grande
    c.font = e.letra("fuerte", texto.length > 4 ? 70 : 80);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = colLuz;
    c.fillText(texto, 0, 4);
    // etiqueta opcional superior (ej. "HOURS")
    if (etiqueta) {
      c.font = e.letra("fuerte", 28);
      const ew = c.measureText(etiqueta).width + 32;
      e.caja(c, -ew / 2, -h / 2 - 30, ew, 38, 16, alerta ? "mal" : "bien", { plano: true, grosor: 5 });
      c.fillStyle = "#ffffff";
      c.fillText(etiqueta, 0, -h / 2 - 10);
    }
  });
  c.restore();
}

// Teléfono móvil centrado en (x, y) de alto h (ancho = 0.53 * h).
// modo: "alerta" | "mama" | "apagado" | "encendido".
// vibra: 0..1 mueve ligeramente el móvil y saca líneas curvas de vibración.
// brillo: 0..1 halo suave delante de la pantalla (útil a oscuras).
export function telefono(c, x, y, h, { modo = "alerta", ang = 0, t = 0, vibra = 0, brillo = 0 } = {}) {
  const H = Math.max(40, h), W = H * 0.54, m = W * 0.08;
  const vx = vibra * 5 * Math.sin(t * 28);
  const vr = vibra * 0.035 * Math.sin(t * 24);
  c.save();
  c.translate(x + vx, y);
  c.rotate(ang + vr);

  if (brillo > 0.01) {
    const colH = modo === "alerta" ? "#ff4a59" : "#9fd8ff";
    const gr = c.createRadialGradient(0, 0, W * 0.25, 0, 0, H * 1.45);
    gr.addColorStop(0, p.alfa(colH, 0.55 * brillo));
    gr.addColorStop(0.45, p.alfa(colH, 0.18 * brillo));
    gr.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gr;
    p.circulo(c, 0, 0, H * 1.45);
    c.fill();
  }

  // líneas de vibración a los lados
  if (vibra > 0.15) {
    c.save();
    c.strokeStyle = modo === "alerta" ? "#ffccd2" : "#ffffff";
    c.lineWidth = Math.max(4, H * 0.022);
    c.lineCap = "round";
    c.globalAlpha = vibra * (0.65 + 0.35 * Math.sin(t * 16));
    for (const s of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const d = W * (0.62 + i * 0.14);
        c.beginPath();
        c.arc(s * d * 0.35, -H * 0.06, d * 0.72, s > 0 ? -0.42 : Math.PI - 0.42, s > 0 ? 0.42 : Math.PI + 0.42);
        c.stroke();
      }
    }
    c.restore();
  }

  // cuerpo del móvil
  const grosor = Math.max(4, Math.min(8, H * 0.026));
  e.caja(c, -W / 2, -H / 2, W, H, W * 0.17, "#24283d", { grosor });

  // pantalla interior
  const sx = -W / 2 + m, sy = -H / 2 + m * 1.3, sw = W - m * 2, sh = H - m * 2.6;
  c.save();
  p.rectRedondo(c, sx, sy, sw, sh, W * 0.11);
  c.clip();
  if (modo === "apagado") {
    c.fillStyle = "#181d2e";
    c.fillRect(sx, sy, sw, sh);
    c.fillStyle = "rgba(255,255,255,0.08)";
    p.poligono(c, [[sx, sy], [sx + sw * 0.65, sy], [sx + sw * 0.2, sy + sh], [sx, sy + sh]]);
    c.fill();
  } else if (modo === "alerta") {
    const pulso = 0.5 + 0.5 * Math.sin(t * 11);
    c.fillStyle = p.mezclaColor("#e62c3f", "#ff5966", pulso);
    c.fillRect(sx, sy, sw, sh);
    // cabecera blanca sutil
    c.fillStyle = "rgba(255,255,255,0.22)";
    c.fillRect(sx, sy, sw, sh * 0.15);
    // triángulo de aviso amarillo
    const triY = sy + sh * 0.42, tr = sw * 0.34;
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [0, triY - tr * 0.95],
      [tr, triY + tr * 0.68],
      [-tr, triY + tr * 0.68],
    ], Math.max(4, tr * 0.16)), "acento", { plano: true, grosor: Math.max(3, grosor * 0.7) });
    c.fillStyle = e.color.contorno;
    c.font = e.letra("fuerte", tr * 1.05);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("!", 0, triY + tr * 0.12);
    // palabra ALERT
    e.caja(c, sx + sw * 0.08, sy + sh * 0.7, sw * 0.84, sh * 0.18, sw * 0.08, "claro", { plano: true, grosor: Math.max(2, grosor * 0.55) });
    c.fillStyle = "#d92238";
    c.font = e.letra("fuerte", Math.max(12, sw * 0.23));
    c.fillText("ALERT", 0, sy + sh * 0.795);
  } else if (modo === "mama") {
    c.fillStyle = "#f4f7fc";
    c.fillRect(sx, sy, sw, sh);
    // cabecera de chat
    c.fillStyle = "#20996c";
    c.fillRect(sx, sy, sw, sh * 0.22);
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", Math.max(12, sw * 0.22));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("Mom", -sw * 0.07, sy + sh * 0.13);
    // corazón latiendo
    const k = 1 + 0.12 * Math.sin(t * 7);
    c.save();
    c.translate(sw * 0.28, sy + sh * 0.13);
    c.scale(k, k);
    p.corazon(c, 0, 0, sw * 0.22);
    c.fillStyle = "#ff5c72";
    c.fill();
    c.restore();
    // burbuja del mensaje
    const bx = sx + sw * 0.08, by = sy + sh * 0.34, bw = sw * 0.84, bh = sh * 0.44;
    e.caja(c, bx, by, bw, bh, sw * 0.12, "#ffffff", { plano: true, grosor: Math.max(2, grosor * 0.45) });
    c.fillStyle = "#1f1b3d";
    c.font = e.letra("fuerte", Math.max(11, sw * 0.19));
    c.fillText("I am", 0, by + bh * 0.34);
    c.fillText("inside", 0, by + bh * 0.68);
  } else {
    c.fillStyle = "#dff1ff";
    c.fillRect(sx, sy, sw, sh);
    c.fillStyle = "#3aa0ff";
    c.fillRect(sx, sy, sw, sh * 0.18);
    c.fillStyle = "#ffffff";
    p.rectRedondo(c, sx + sw * 0.1, sy + sh * 0.28, sw * 0.68, sh * 0.16, sw * 0.08);
    c.fill();
    p.rectRedondo(c, sx + sw * 0.22, sy + sh * 0.52, sw * 0.68, sh * 0.16, sw * 0.08);
    c.fill();
  }
  c.restore();

  // notch / altavoz superior
  c.fillStyle = "#121524";
  p.rectRedondo(c, -W * 0.18, sy + m * 0.18, W * 0.36, m * 0.42, m * 0.21);
  c.fill();
  c.restore();
}

// Ciudad lejana vista desde muy alto (para cuando cae el blindaje de la cabina).
// yBase: línea del horizonte urbano. alerta: 0..1 tiñe el cielo ligeramente de ámbar/humo.
export function ciudadLejana(c, t, { yBase = 1520, opacidad = 1, alerta = 0 } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  // cielo despejado
  const gCielo = c.createLinearGradient(0, 300, 0, yBase);
  gCielo.addColorStop(0, p.mezclaColor("#4fbaff", "#9eb8a8", alerta));
  gCielo.addColorStop(1, p.mezclaColor("#c9eeff", "#dfd7aa", alerta));
  c.fillStyle = gCielo;
  c.fillRect(-300, -300, 1700, 2500);
  // nubes lejanas pequeñas
  c.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < 4; i++) {
    const nx = ((180 + i * 310 - t * (10 + i * 3)) % 1400 + 1400) % 1400 - 160;
    p.nube(c, nx, 640 + (i % 2) * 140, 170 + (i % 2) * 40, 74);
    c.fill();
  }
  // rascacielos en dos capas
  for (const capa of [0, 1]) {
    for (const b of EDIFICIOS) {
      if (b.capa !== capa) continue;
      const by = yBase - b.h + (capa ? 90 : 0);
      c.fillStyle = b.c;
      c.fillRect(b.x, by, b.w, b.h + 400);
      c.fillStyle = "rgba(255,248,210,0.45)";
      const vw = b.w * 0.16, vh = 14;
      for (const v of b.ventanas) {
        if (!v.enc) continue;
        const wx = b.x + b.w * 0.14 + v.col * b.w * 0.28;
        const wy = by + 24 + v.fil * 34;
        if (wy < yBase + 80) c.fillRect(wx, wy, vw, vh);
      }
    }
  }
  // parque verde y carretera minúscula abajo
  c.fillStyle = "#5dc46d";
  c.fillRect(-200, yBase - 12, 1500, 48);
  c.fillStyle = "#3c4252";
  c.fillRect(-200, yBase + 34, 1500, 260);
  c.fillStyle = "#ffd95e";
  for (let i = 0; i < 10; i++) c.fillRect(-100 + i * 150, yBase + 72, 66, 7);
  // coches diminutos
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 ? 1 : -1;
    const cx = ((i * 270 + dir * t * (55 + i * 12)) % 1300 + 1300) % 1300 - 110;
    const cy = i % 2 ? yBase + 46 : yBase + 84;
    c.fillStyle = ["#ff5c5c", "#ffc93c", "#ffffff", "#3aa0ff", "#ff9a3a"][i];
    p.rectRedondo(c, cx, cy, 42, 18, 6);
    c.fill();
  }
  c.restore();
}

// Fondo del hueco oscuro del ascensor con muros, losas, rieles guía, cables y contrapeso.
// desplazaY: cuánto se mueven las marcas de losa (para simular subida/bajada).
export function huecoFondo(c, t, { x0 = 90, x1 = 990, luz = 0, desplazaY = 0 } = {}) {
  const g = c.createLinearGradient(0, -100, 0, 2000);
  g.addColorStop(0, "#12172b");
  g.addColorStop(0.55, "#1f2745");
  g.addColorStop(1, "#0d1121");
  c.fillStyle = g;
  c.fillRect(-500, -400, 2100, 2700);

  // muros laterales oscuros con juntas de losas
  c.fillStyle = "#2b3352";
  c.fillRect(-500, -400, 500 + x0, 2700);
  c.fillRect(x1, -400, 1100, 2700);
  c.fillStyle = "#191f38";
  const paso = 340;
  const off = ((desplazaY % paso) + paso) % paso;
  for (let y = -paso + off; y < 2200; y += paso) {
    c.fillRect(x0, y, x1 - x0, 18);
    // reflejo sutil en los muros
    c.fillStyle = "#3c466b";
    c.fillRect(-500, y - 6, 500 + x0, 10);
    c.fillRect(x1, y - 6, 1100, 10);
    c.fillStyle = "#191f38";
  }

  // rieles guía verticales de acero
  for (const rx of [x0 + 34, x1 - 54]) {
    c.fillStyle = "#5b6787";
    c.fillRect(rx, -400, 20, 2700);
    c.fillStyle = "#8a98ba";
    c.fillRect(rx + 4, -400, 5, 2700);
  }

  // cables de acero principales
  c.strokeStyle = "#6c7899";
  c.lineWidth = 7;
  c.beginPath();
  for (const cx of [380, 415, 580, 615]) {
    c.moveTo(cx, -400);
    c.lineTo(cx, 2300);
  }
  c.stroke();

  // contrapeso bajando/subiendo en el lado derecho
  const cy = 620 + Math.sin(desplazaY * 0.004 + t * 0.2) * 180;
  c.fillStyle = "#3f4968";
  p.rectRedondo(c, x1 - 155, cy, 88, 250, 10);
  c.fill();
  c.fillStyle = "#262d47";
  for (let i = 0; i < 6; i++) c.fillRect(x1 - 147, cy + 20 + i * 36, 72, 10);

  if (luz > 0) {
    c.fillStyle = p.alfa("#a7d8ff", 0.14 * luz);
    c.fillRect(x0, -400, x1 - x0, 2700);
  }
}

// Dibuja el interior de la cabina del ascensor llenando la pantalla.
// luz: 0..1 (panel de techo). transparencia: 0..1 (paredes se vuelven vidrio dejando ver huecoFondo).
// blindaje: 0..1 (crecen placas de acero gruesas con remaches). blindajeCae: 0..1 (se despegan y caen).
// destello: 0..1 (fogonazo cálido saliendo por la rendija de las puertas).
// puertas: 0..1 (apertura lateral). ciudad: 0..1 (deja ver ciudadLejana debajo del blindaje).
// botonesEncendidos: 0..1. alertaLuz: 0..1 (tinte rojo sutil). scrollY: desplazamiento del hueco.
// adentroFondo: callback (c) => {} para pintar detrás de las puertas abiertas (si puertas > 0).
export function cabina(c, t, {
  luz = 1,
  transparencia = 0,
  blindaje = 0,
  blindajeCae = 0,
  destello = 0,
  puertas = 0,
  piso = "12",
  botonesEncendidos = 1,
  alertaLuz = 0,
  ciudad = 0,
  scrollY = 0,
  barraY = BARRA_CABINA_Y,
  adentroFondo = null,
} = {}) {
  // 1. Lo que hay detrás de la cabina (hueco oscuro y/o ciudad lejana)
  huecoFondo(c, t, { desplazaY: scrollY });
  if (ciudad > 0.01) ciudadLejana(c, t, { yBase: 1460, opacidad: ciudad });

  // 2. Paredes interiores de acero (opacidad 1 - transparencia)
  const opPared = p.limita(1 - transparencia);
  if (opPared > 0.01) {
    c.save();
    c.globalAlpha *= opPared;
    // pared trasera
    c.fillStyle = "#b8c4d9";
    c.fillRect(105, 420, 870, 1140);
    // reflejo vertical metálico suave
    const gp = c.createLinearGradient(105, 0, 975, 0);
    gp.addColorStop(0, "rgba(255,255,255,0.22)");
    gp.addColorStop(0.22, "rgba(255,255,255,0.02)");
    gp.addColorStop(0.65, "rgba(31,27,61,0.08)");
    gp.addColorStop(1, "rgba(255,255,255,0.25)");
    c.fillStyle = gp;
    c.fillRect(105, 420, 870, 1140);
    // juntas verticales de paneles
    c.fillStyle = "#7e8aa6";
    c.fillRect(216, 420, 6, 1140);
    c.fillRect(746, 420, 6, 1140);
    c.fillRect(105, 1190, 870, 6);

    // pared izquierda en perspectiva
    c.fillStyle = "#9aa7c0";
    p.poligono(c, [[-200, -100], [115, 420], [115, 1550], [-200, 1860]]);
    c.fill();
    c.strokeStyle = "#5f6a87";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(115, 420); c.lineTo(115, 1550);
    c.moveTo(-200, 1190); c.lineTo(115, 1190);
    c.stroke();

    // pared derecha en perspectiva
    c.fillStyle = "#919eb8";
    p.poligono(c, [[1280, -100], [965, 420], [965, 1550], [1280, 1860]]);
    c.fill();
    c.strokeStyle = "#5f6a87";
    c.beginPath();
    c.moveTo(965, 420); c.lineTo(965, 1550);
    c.moveTo(965, 1190); c.lineTo(1280, 1190);
    c.stroke();

    // techo en perspectiva y panel luminoso
    c.fillStyle = "#7b86a1";
    p.poligono(c, [[-200, -100], [1280, -100], [965, 420], [115, 420]]);
    c.fill();
    // marco de la luz
    e.pieza(c, (g) => p.poligonoRedondo(g, [[200, 210], [880, 210], [810, 365], [270, 365]], 18), "#3e4661", { plano: true, grosor: 6 });
    const colLuz = p.mezclaColor("#4d556e", "#fff8d6", luz);
    e.pieza(c, (g) => p.poligonoRedondo(g, [[222, 224], [858, 224], [795, 348], [285, 348]], 12), colLuz, { plano: true, sinBorde: true });
    if (luz > 0.1) {
      const gl = c.createRadialGradient(540, 340, 30, 540, 560, 760);
      gl.addColorStop(0, p.alfa("#fff5bf", 0.42 * luz));
      gl.addColorStop(1, "rgba(255,245,191,0)");
      c.fillStyle = gl;
      c.fillRect(-100, 180, 1280, 1400);
    }

    // suelo en perspectiva con baldosas
    c.fillStyle = "#48506b";
    p.poligono(c, [[115, 1545], [965, 1545], [1340, 2100], [-260, 2100]]);
    c.fill();
    c.fillStyle = "#3c435c";
    for (let i = -1; i < 6; i++) {
      const xTop = 140 + i * 165;
      const xBot = -120 + i * 265;
      p.poligono(c, [[xTop, 1545], [xTop + 80, 1545], [xBot + 130, 2100], [xBot, 2100]]);
      c.fill();
    }
    // zócalo de acero brillante
    c.fillStyle = "#626d8a";
    c.fillRect(105, 1525, 870, 26);

    // puertas dobles e interior detrás si se abren
    const { x0, x1, y0, y1 } = PUERTA_CABINA;
    const pw = (x1 - x0) / 2;
    const abra = pw * 0.92 * p.limita(puertas);
    c.save();
    c.beginPath();
    c.rect(x0, y0, x1 - x0, y1 - y0);
    c.clip();
    if (adentroFondo) {
      adentroFondo(c);
    } else {
      c.fillStyle = "#262d47";
      c.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    // hoja izquierda
    e.caja(c, x0 - abra, y0, pw - 2, y1 - y0, 4, "#aebbd4", { plano: true, grosor: 6 });
    c.fillStyle = "rgba(255,255,255,0.28)";
    c.fillRect(x0 - abra + 36, y0 + 18, 28, y1 - y0 - 36);
    // hoja derecha
    e.caja(c, x0 + pw + 2 + abra, y0, pw - 2, y1 - y0, 4, "#a3b1cc", { plano: true, grosor: 6 });
    c.fillStyle = "rgba(255,255,255,0.24)";
    c.fillRect(x0 + pw + 40 + abra, y0 + 18, 28, y1 - y0 - 36);
    c.restore();

    // marco exterior de las puertas
    c.strokeStyle = "#3e4661";
    c.lineWidth = 18;
    c.strokeRect(x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 14);
    // rendija central
    if (puertas < 0.05) {
      c.fillStyle = "#1b1f33";
      c.fillRect(x0 + pw - 5, y0, 10, y1 - y0);
    }

    // indicador de piso arriba de las puertas
    e.caja(c, 370, 565, 220, 106, 18, "#22273d", { grosor: 7, sombraEn: 10 });
    const colInd = p.mezclaColor("#444a5e", "#ffb836", botonesEncendidos);
    // flecha arriba animada
    if (botonesEncendidos > 0.1) {
      const fy = 618 + Math.sin(t * 7) * 5;
      e.pieza(c, (g) => p.poligono(g, [[415, fy + 16], [435, fy - 18], [455, fy + 16]]), colInd, { plano: true, sinBorde: true });
    }
    c.fillStyle = colInd;
    c.font = e.letra("fuerte", 56);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(piso, 515, 622);

    // panel de botones a la derecha
    e.caja(c, 778, 860, 152, 470, 18, "#3e4661", { grosor: 7, sombraEn: 10 });
    // rejilla altavoz
    c.fillStyle = "#24293d";
    for (let i = 0; i < 4; i++) c.fillRect(806, 892 + i * 18, 96, 8);
    // botones de piso
    const labels = ["14", "13", "12", "11", "10", "9", "8", "7"];
    labels.forEach((lbl, i) => {
      const col = i % 2, fil = Math.floor(i / 2);
      const bx = 822 + col * 62, by = 998 + fil * 62;
      const activo = lbl === piso && botonesEncendidos > 0.1;
      const fill = activo ? "#ffe26a" : p.mezclaColor("#616982", "#e8eef7", botonesEncendidos);
      e.bola(c, bx, by, 23, fill, { plano: true, grosor: 4 });
      c.fillStyle = "#1f1b3d";
      c.font = e.letra("fuerte", 20);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(lbl, bx, by + 1);
    });
    // botón rojo de alarma
    e.bola(c, 854, 1272, 26, p.mezclaColor("#6e3a42", "#ff4757", 0.35 + 0.65 * botonesEncendidos), { plano: true, grosor: 5 });
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", 22);
    c.fillText("!", 854, 1273);

    c.restore();
  }

  // si las paredes son transparentes, mantenemos un contorno sutil del armazón de la cabina
  if (transparencia > 0.05) {
    c.save();
    c.globalAlpha = 0.85;
    c.strokeStyle = "#8c9bb8";
    c.lineWidth = 10;
    c.strokeRect(115, 420, 850, 1125);
    c.strokeStyle = "rgba(180,220,255,0.28)";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(115, 420); c.lineTo(965, 1545);
    c.moveTo(965, 420); c.lineTo(115, 1545);
    c.stroke();
    c.restore();
  }

  // 3. Barra horizontal trasera/lateral de sujeción (siempre firme, para agarrarse)
  c.save();
  e.caja(c, 130, barraY - 12, 64, 42, 10, "#4c5673", { plano: true, grosor: 5 });
  e.caja(c, 710, barraY - 12, 64, 42, 10, "#4c5673", { plano: true, grosor: 5 });
  e.caja(c, 130, barraY - 14, 650, 28, 14, "#d6dfed", { plano: true, grosor: 6 });
  c.fillStyle = "rgba(255,255,255,0.75)";
  c.fillRect(150, barraY - 8, 610, 8);
  c.restore();

  // 4. Placas de blindaje gruesas (aparecen en "bunker" y luego se despegan cayendo como papel)
  if (blindaje > 0.01 && blindajeCae < 0.99) {
    const placas = [
      { x: 30, y: 510, w: 220, h: 430, dir: -1, rot: -0.55 },
      { x: 30, y: 970, w: 210, h: 460, dir: -1, rot: 0.48 },
      { x: 825, y: 510, w: 225, h: 430, dir: 1, rot: 0.6 },
      { x: 830, y: 970, w: 220, h: 460, dir: 1, rot: -0.5 },
      { x: 265, y: 450, w: 545, h: 170, dir: 0.2, rot: 0.35 },
    ];
    placas.forEach((pl, i) => {
      const k = p.llega(p.limita(blindaje * 1.4 - i * 0.1));
      if (k <= 0.01) return;
      const cae = p.parte(p.limita(blindajeCae * 1.25 - i * 0.06));
      const px = pl.x + pl.dir * cae * 180;
      const py = pl.y - (1 - k) * 90 + cae * 980;
      const scaleY = 1 - cae * 0.55; // efecto de hoja girando
      c.save();
      c.globalAlpha = Math.max(0, 1 - cae * 0.7);
      c.translate(px + pl.w / 2, py + pl.h / 2);
      c.rotate(pl.rot * cae);
      c.scale(k, k * scaleY);
      // espesor grueso del blindaje (60 px aparente en el canto)
      const gros = 26 * (1 - 0.85 * cae);
      e.caja(c, -pl.w / 2 + gros, -pl.h / 2 + gros, pl.w, pl.h, 16, "#3b4359", { plano: true, grosor: 6 });
      e.caja(c, -pl.w / 2, -pl.h / 2, pl.w, pl.h, 16, "#7b869e", { grosor: 7, sombraEn: 14 });
      // remaches grandes en las esquinas
      c.fillStyle = "#c8d3e6";
      const rx = pl.w / 2 - 26, ry = pl.h / 2 - 26;
      for (const [dx, dy] of [[-rx, -ry], [rx, -ry], [-rx, ry], [rx, ry]]) {
        p.circulo(c, dx, dy, 12);
        c.fill();
        c.strokeStyle = "#2b3247";
        c.lineWidth = 4;
        c.stroke();
      }
      c.restore();
    });
  }

  // 5. Destello luminoso que entra por la rendija de las puertas (redondo y cálido, no láser)
  if (destello > 0.01) {
    const midX = (PUERTA_CABINA.x0 + PUERTA_CABINA.x1) / 2;
    const midY = (PUERTA_CABINA.y0 + PUERTA_CABINA.y1) / 2;
    c.save();
    c.fillStyle = p.alfa("#fff9b8", destello);
    c.fillRect(midX - 8 - destello * 22, PUERTA_CABINA.y0, 16 + destello * 44, PUERTA_CABINA.y1 - PUERTA_CABINA.y0);
    const gd = c.createRadialGradient(midX, midY, 20, midX, midY, 180 + destello * 650);
    gd.addColorStop(0, p.alfa("#ffffff", 0.96 * destello));
    gd.addColorStop(0.28, p.alfa("#fff08a", 0.78 * destello));
    gd.addColorStop(0.65, p.alfa("#ffb94a", 0.32 * destello));
    gd.addColorStop(1, "rgba(255,185,74,0)");
    c.fillStyle = gd;
    c.fillRect(-300, -200, 1700, 2300);
    c.restore();
  }

  // 6. Tinte rojo de alerta
  if (alertaLuz > 0.01) {
    c.fillStyle = p.alfa("#ff3b4e", 0.16 * alertaLuz);
    c.fillRect(-300, -200, 1700, 2300);
  }
}

// Capa atmosférica encima de Teo dentro de la cabina: penumbra azulada si baja la luz + fogonazo de destello.
export function penumbraCabina(c, luz = 1, destello = 0) {
  if (luz < 0.98) {
    c.fillStyle = p.alfa("#101630", 0.56 * (1 - p.limita(luz)));
    c.fillRect(-300, -200, 1700, 2300);
  }
  if (destello > 0.05) {
    c.fillStyle = p.alfa("#fff6bd", 0.34 * p.limita(destello));
    c.fillRect(-300, -200, 1700, 2300);
  }
}

// Pinza del freno industrial del ascensor centrada en (x, y) de ancho total w sobre un riel vertical.
// cierre: 0 (abierta por electricidad) a 1 (cerrada de golpe). electricidad: 0..1 (rayito amarillo).
// chispa: 0..1 (estrella amarilla de impacto al cerrarse).
export function pinzaFreno(c, x, y, w, { cierre = 0, electricidad = 0, chispa = 0, t = 0 } = {}) {
  const s = w / 480;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  // riel guía central vertical
  e.caja(c, -34, -220, 68, 440, 8, "#6f7b99", { plano: true, grosor: 6 });
  c.fillStyle = "#a3b0cc";
  c.fillRect(-10, -214, 18, 428);

  // bobina electromagnética superior (cobre)
  e.caja(c, -125, -158, 250, 74, 14, "#3b435c", { grosor: 7 });
  e.caja(c, -86, -144, 172, 46, 10, "#d4793d", { plano: true, grosor: 5 });
  c.strokeStyle = "#8a4420";
  c.lineWidth = 5;
  c.beginPath();
  for (let i = 0; i < 7; i++) {
    const bx = -66 + i * 22;
    c.moveTo(bx, -142); c.lineTo(bx, -100);
  }
  c.stroke();

  // mordazas izquierda y derecha con pastillas de fricción cobrizas
  const sep = p.mezcla(86, 26, p.limita(cierre));
  const ang = p.mezcla(0.26, 0, p.limita(cierre));
  for (const lado of [-1, 1]) {
    c.save();
    c.translate(lado * 120, -64);
    c.rotate(-lado * ang);
    e.objeto(c, (c) => {
      // brazo de hierro
      e.pieza(c, (g) => p.poligonoRedondo(g, [
        [lado * -46, -24],
        [lado * 72, -14],
        [lado * 84, 120],
        [lado * (-120 + sep), 156],
        [lado * (-120 + sep), 60],
        [lado * -16, 46],
      ], 14), "#4b5575", { grosor: 7 });
      // pastilla de freno
      const px = lado > 0 ? -120 + sep - 20 : 120 - sep - 8;
      e.caja(c, px, 64, 28, 86, 8, "#c24b3a", { plano: true, grosor: 5 });
      // perno pivotante
      e.bola(c, lado * 22, 6, 18, "#c8d3e6", { plano: true, grosor: 5 });
    });
    c.restore();
    // muelle lateral
    const mx0 = lado * 190, mx1 = lado * (sep + 54);
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(mx0, 38);
      for (let i = 1; i < 6; i++) {
        g.lineTo(p.mezcla(mx0, mx1, i / 6), 38 + (i % 2 ? -18 : 18));
      }
      g.lineTo(mx1, 38);
    }, { papel: "#c5cfe0", grosor: 11 });
  }

  // rayito amarillo de electricidad sosteniendo la pinza abierta
  if (electricidad > 0.05 && cierre < 0.8) {
    c.save();
    c.globalAlpha = electricidad * (0.75 + 0.25 * Math.sin(t * 28));
    c.translate(0, 34);
    const jx = 8 * Math.sin(t * 22);
    c.fillStyle = "rgba(255,232,80,0.32)";
    p.ovalo(c, 0, 0, 96, 48);
    c.fill();
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(-72, 0);
      g.lineTo(-34 + jx * 0.5, -24);
      g.lineTo(-10, 16);
      g.lineTo(14 + jx, -26);
      g.lineTo(38, 14);
      g.lineTo(72, 0);
    }, { papel: "#ffe64d", grosor: 14 });
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(-72, 0);
      g.lineTo(-34 + jx * 0.5, -24);
      g.lineTo(-10, 16);
      g.lineTo(14 + jx, -26);
      g.lineTo(38, 14);
      g.lineTo(72, 0);
    }, { papel: "#ffffff", grosor: 5 });
    c.restore();
  }

  // chispa de impacto (estrella amarilla de 4 puntas) al cerrarse en "slams"
  if (chispa > 0.02) {
    for (const sx of [-38, 38]) {
      c.save();
      c.translate(sx, 48);
      c.scale(chispa, chispa);
      p.estrella(c, 0, 0, 4, 88, 22, t * 2);
      c.fillStyle = "#ffe047";
      c.fill();
      c.lineWidth = 7;
      c.strokeStyle = e.color.contorno;
      c.stroke();
      p.estrella(c, 0, 0, 4, 48, 12, t * 2);
      c.fillStyle = "#ffffff";
      c.fill();
      c.restore();
    }
  }
  c.restore();
}

// Vista en corte del hueco del ascensor con dos losas de piso, puertas de planta, cables, contrapeso y cabina parada.
// cabY: y del techo de la cabina (parada entre pisos alrededor de 850..1240).
// dentroCab: callback (c, { x, y, w, h }) para pintar a Teo dentro de la cabina.
export function huecoCorte(c, t, {
  cabY = 850,
  cabW = 340,
  cabH = 420,
  luzCab = 0.25,
  dentroCab = null,
} = {}) {
  c.save();
  // fondo interior del edificio (corte de pisos oscuros a los lados)
  c.fillStyle = "#181e36";
  c.fillRect(-500, -400, 2100, 2800);

  // paredes de las plantas a la izquierda y derecha (ladrillo/yeso tenue)
  c.fillStyle = "#2d3552";
  c.fillRect(-200, -200, 390, 2400);
  c.fillRect(890, -200, 400, 2400);

  // pozo central
  huecoFondo(c, t, { x0: 190, x1: 890 });

  // losas de hormigón gruesas de dos pisos (arriba y abajo, dejando a la cabina entre medias)
  for (const [fy, num] of [[580, "5"], [1520, "4"]]) {
    e.caja(c, -200, fy, 420, 74, 6, "#8a92a6", { plano: true, grosor: 7 });
    e.caja(c, 860, fy, 420, 74, 6, "#8a92a6", { plano: true, grosor: 7 });
    // hueco de puerta en el muro izquierdo (donde no llega la cabina)
    e.caja(c, 168, fy - 245, 36, 245, 4, "#c2ccde", { plano: true, grosor: 6 });
    // interior mínimo del pasillo de cada planta
    c.fillStyle = "#565e78";
    c.fillRect(-100, fy - 250, 268, 250);
    c.fillStyle = "#ffdd8a";
    c.fillRect(40, fy - 220, 90, 26);
    c.fillStyle = "#d9e0f0";
    c.font = e.letra("fuerte", 56);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(num, 85, fy - 125);
  }

  // cables que sostienen la cabina hasta arriba
  const cabX = 510 - cabW / 2;
  c.strokeStyle = "#8a98ba";
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(cabX + cabW * 0.4, -200); c.lineTo(cabX + cabW * 0.4, cabY);
  c.moveTo(cabX + cabW * 0.6, -200); c.lineTo(cabX + cabW * 0.6, cabY);
  c.stroke();

  // cabina en corte (se ve su techo fino, sus paredes finísimas y el interior)
  e.objeto(c, (c) => {
    // interior oscuro/apagado
    e.caja(c, cabX, cabY, cabW, cabH, 14, p.mezclaColor("#2a324d", "#5e6a87", luzCab), { plano: true, grosor: 8 });
    // luz de emergencia tenue
    c.fillStyle = p.alfa("#ffeb99", 0.25 + 0.55 * luzCab);
    c.fillRect(cabX + 46, cabY + 14, cabW - 92, 18);
    if (dentroCab) {
      c.save();
      p.rectRedondo(c, cabX + 12, cabY + 12, cabW - 24, cabH - 24, 8);
      c.clip();
      dentroCab(c, { x: cabX, y: cabY, w: cabW, h: cabH });
      c.restore();
    }
    // paredes de chapa muy finas en el corte
    c.strokeStyle = "#d6dfed";
    c.lineWidth = 10;
    c.strokeRect(cabX + 2, cabY + 2, cabW - 4, cabH - 4);
    // enganche del cable en el techo
    e.caja(c, cabX + cabW * 0.34, cabY - 26, cabW * 0.32, 26, 8, "#4c5673", { plano: true, grosor: 5 });
  });
  c.restore();
}

// Chapa metálica finísima ondulada como papel de aluminio, vista en gran tamaño.
// x, y, w, h: caja de la lámina. canto: "der" o "izq" (donde se ve el grosor de ~5 px).
// flechas: 0..1 dibuja flechas verdes radiactivas chocando/rebotando desde fuera.
export function chapaFina(c, t, { x = 140, y = 700, w = 800, h = 800, ondulacion = 1, flechas = 0, opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  const forma = (g) => {
    g.beginPath();
    g.moveTo(x, y);
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const dy = Math.sin(u * Math.PI * 3 + t * 2.2) * 14 * ondulacion;
      g.lineTo(x + u * w, y + dy);
    }
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const dx = Math.sin(u * Math.PI * 4 + t * 1.9) * 10 * ondulacion;
      g.lineTo(x + w + dx, y + u * h);
    }
    for (let i = 16; i >= 0; i--) {
      const u = i / 16;
      const dy = Math.sin(u * Math.PI * 3 + t * 2.2 + 0.6) * 14 * ondulacion;
      g.lineTo(x + u * w, y + h + dy);
    }
    g.closePath();
  };
  // relleno metálico brillante tipo papel de aluminio con franjas móviles
  c.save();
  forma(c);
  c.clip();
  const gr = c.createLinearGradient(x, y, x + w, y + h);
  gr.addColorStop(0, "#aab6cc");
  gr.addColorStop(0.28, "#e6edf7");
  gr.addColorStop(0.5, "#8f9cb5");
  gr.addColorStop(0.72, "#f0f5fc");
  gr.addColorStop(1, "#9aa7bf");
  c.fillStyle = gr;
  c.fillRect(x - 30, y - 30, w + 60, h + 60);
  // ondas brillantes diagonales que se mueven despacio
  c.fillStyle = "rgba(255,255,255,0.45)";
  for (let i = 0; i < 4; i++) {
    const off = ((t * 50 + i * 240) % (w + 300)) - 150;
    p.poligono(c, [[x + off, y - 40], [x + off + 68, y - 40], [x + off - 90, y + h + 40], [x + off - 158, y + h + 40]]);
    c.fill();
  }
  c.restore();

  // contorno finísimo que enseña el canto real de papel
  forma(c);
  c.lineWidth = 6;
  c.strokeStyle = "#3e4661";
  c.stroke();

  // canto de aluminio resaltado en el borde derecho (4-6 px)
  c.strokeStyle = "#ffffff";
  c.lineWidth = 4;
  c.beginPath();
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    const px = x + w + Math.sin(u * Math.PI * 4 + t * 1.9) * 10 * ondulacion;
    if (i === 0) c.moveTo(px, y);
    else c.lineTo(px, y + u * h);
  }
  c.stroke();

  // flechas verdes de radiación desde fuera rebotando/empujando la chapa
  if (flechas > 0.01) {
    for (let i = 0; i < 3; i++) {
      const fy = y + 180 + i * 220;
      const fx = x + w + 125 - 65 * Math.abs(Math.sin(t * 2.8 + i * 0.9));
      e.flecha(c, fx + 95, fy, fx - 55, fy, { u: flechas, papel: "#b8f22c", grosor: 18 });
    }
  }
  c.restore();
}

// Coche aparcado de lado centrado horizontalmente en x, con ruedas apoyadas en sueloY y ancho w.
// arena: 0..1 capa de arena radiactiva brillante acumulada encima como nieve.
export function coche(c, x, sueloY, w, { color = "#d95b4a", arena = 0, luces = 0 } = {}) {
  const s = w / 340;
  c.save();
  c.translate(x, sueloY);
  c.scale(s, s);
  sombra(c, 0, 2, 165, 0.32);
  e.objeto(c, (c) => {
    // carrocería baja
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [-158, -32], [-154, -84], [-96, -94], [-58, -152],
      [64, -152], [108, -94], [156, -82], [160, -32],
    ], 18), color, { grosor: 7 });
    // ventanillas
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-82, -94], [-50, -138], [-6, -138], [-6, -94]], 8), "#2c3852", { plano: true, grosor: 5 });
    e.pieza(c, (g) => p.poligonoRedondo(g, [[8, -94], [8, -138], [58, -138], [94, -94]], 8), "#2c3852", { plano: true, grosor: 5 });
    // faros y pilotos
    e.caja(c, 134, -76, 22, 18, 6, luces > 0 ? "#fff3a6" : "#d9d3bc", { plano: true, grosor: 4 });
    e.caja(c, -156, -74, 18, 18, 6, "#ff4d5a", { plano: true, grosor: 4 });
    // ruedas
    for (const rx of [-96, 98]) {
      e.bola(c, rx, -34, 34, "#232638", { plano: true, grosor: 6 });
      e.bola(c, rx, -34, 16, "#b8c2d6", { plano: true, grosor: 4 });
    }
    // capa de arena radiactiva acumulada encima como nieve
    if (arena > 0.02) {
      const k = p.limita(arena);
      const h = 8 + 38 * k;
      e.pieza(c, (g) => {
        g.beginPath();
        g.moveTo(-150, -86);
        g.quadraticCurveTo(-125, -94 - h * 0.6, -86, -98);
        g.quadraticCurveTo(-58, -152 - h * 0.9, 6, -154 - h);
        g.quadraticCurveTo(64, -154 - h * 0.9, 108, -98 - h * 0.3);
        g.quadraticCurveTo(140, -88 - h * 0.55, 152, -82);
        g.lineTo(148, -74);
        g.lineTo(94, -84);
        g.lineTo(58, -136);
        g.lineTo(-56, -136);
        g.lineTo(-96, -84);
        g.lineTo(-148, -76);
        g.closePath();
      }, "#cce843", { plano: true, grosor: 5 });
    }
  });
  c.restore();
}

// Escena completa de la calle bajo cielo verdoso radiactivo, edificios, portal izquierdo, asfalto y tres coches.
// arena: 0..1 crecimiento de la capa brillante en coches y suelo (hasta ~60 px).
export function calleFallout(c, t, { arena = 0, portalX = 185 } = {}) {
  // cielo verdoso oscuro bajo
  const gc = c.createLinearGradient(0, -100, 0, 1280);
  gc.addColorStop(0, "#2c3d31");
  gc.addColorStop(0.55, "#4c6340");
  gc.addColorStop(1, "#70854a");
  c.fillStyle = gc;
  c.fillRect(-400, -400, 1900, 2000);
  // nubes pesadas bajas
  c.fillStyle = "rgba(44,58,42,0.72)";
  for (let i = 0; i < 6; i++) {
    const nx = ((i * 290 - t * 24) % 1600 + 1600) % 1600 - 260;
    p.nube(c, nx, 540 + (i % 2) * 85, 420, 175);
    c.fill();
  }

  // edificios al fondo (oscuros, siluetas urbanas)
  const bloques = [
    [-20, 480, 290, 960, "#3a4548"],
    [240, 560, 210, 880, "#465152"],
    [420, 420, 250, 1020, "#323c42"],
    [650, 590, 200, 850, "#444e52"],
    [820, 470, 320, 970, "#354045"],
  ];
  for (const [bx, by, bw, bh, bc] of bloques) {
    c.fillStyle = bc;
    c.fillRect(bx, by, bw, bh);
    // algunas ventanas tenues ámbar
    c.fillStyle = "rgba(255,214,120,0.34)";
    for (let r = 0; r < 6; r++) for (let col = 0; col < 3; col++) {
      if ((r + col + Math.floor(bx)) % 3 === 0) c.fillRect(bx + 26 + col * 62, by + 64 + r * 92, 34, 46);
    }
  }

  // farola encendida en tono verdoso-amarillo
  e.caja(c, 534, 780, 18, 660, 6, "#2c3340", { plano: true, grosor: 4 });
  e.caja(c, 514, 760, 108, 28, 12, "#2c3340", { plano: true, grosor: 4 });
  const gf = c.createRadialGradient(594, 785, 10, 594, 960, 260);
  gf.addColorStop(0, "rgba(232,255,150,0.55)");
  gf.addColorStop(1, "rgba(232,255,150,0)");
  c.fillStyle = gf;
  c.fillRect(320, 740, 550, 620);

  // acera y portal del edificio a la izquierda (abierto con luz cálida interior)
  c.fillStyle = "#6e7573";
  c.fillRect(-300, 1390, 1700, 90);
  // fachada del edificio del portal
  e.caja(c, portalX - 240, 790, 420, 650, 10, "#5e534c", { plano: true, grosor: 7 });
  e.caja(c, portalX - 110, 1040, 190, 390, 14, "#ffd980", { plano: true, grosor: 8 });
  // toldo oscuro sobre el portal
  e.pieza(c, (g) => p.poligonoRedondo(g, [[portalX - 165, 1040], [portalX + 125, 1040], [portalX + 145, 975], [portalX - 145, 975]], 10), "#2c3b45", { grosor: 6 });

  // asfalto de la carretera
  c.fillStyle = "#2b303a";
  c.fillRect(-300, 1465, 1700, 700);
  c.fillStyle = "#d9c24c";
  for (let i = 0; i < 6; i++) c.fillRect(40 + i * 210, 1655, 110, 16);

  // tres coches aparcados con arena encima
  coche(c, 220, 1475, 290, { color: "#4b7bec", arena });
  coche(c, 550, 1475, 300, { color: "#e05a47", arena });
  coche(c, 880, 1475, 290, { color: "#d4b038", arena });

  // capa de arena brillante acumulada en el asfalto (hasta ~60 px)
  if (arena > 0.02) {
    const h = 62 * p.limita(arena);
    c.fillStyle = "#bde036";
    c.beginPath();
    c.moveTo(-300, 1980);
    for (let x = -300; x <= 1400; x += 65) {
      const y = 1488 - h * (0.65 + 0.35 * Math.sin(x * 0.015 + 1.2));
      c.lineTo(x, y);
    }
    c.lineTo(1400, 1980);
    c.closePath();
    c.fill();
    c.fillStyle = "#e4ff7a";
    c.beginPath();
    for (let x = -220; x <= 1300; x += 80) {
      const y = 1488 - h * (0.68 + 0.32 * Math.sin(x * 0.015 + 1.2));
      c.moveTo(x + 28, y + 6);
      p.ovalo(c, x, y + 6, 30, 7);
    }
    c.fill();
  }
}

// Lluvia de arena radiactiva brillante cayendo inclinada (una sola pasada de fill para velocidad).
export function arenaLloviendo(c, t, { fuerza = 1, opacidad = 0.92 } = {}) {
  if (opacidad <= 0.01 || fuerza <= 0.01) return;
  const n = Math.min(GRANOS_ARENA.length, Math.round(GRANOS_ARENA.length * p.limita(fuerza)));
  c.save();
  // halo verdoso suave
  c.globalAlpha = 0.28 * opacidad;
  c.fillStyle = "#c9ff36";
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const g = GRANOS_ARENA[i];
    const py = ((g.y + t * 540 * g.v) % 2200 + 2200) % 2200 - 150;
    const px = ((g.x - py * 0.24 - t * 80 * g.v) % 1500 + 1500) % 1500 - 200;
    const R = g.r * 2.1;
    c.moveTo(px + R, py);
    c.arc(px, py, R, 0, Math.PI * 2);
  }
  c.fill();
  // granos nítidos
  c.globalAlpha = opacidad;
  c.fillStyle = "#eeff85";
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const g = GRANOS_ARENA[i];
    const py = ((g.y + t * 540 * g.v) % 2200 + 2200) % 2200 - 150;
    const px = ((g.x - py * 0.24 - t * 80 * g.v) % 1500 + 1500) % 1500 - 200;
    const R = g.r * (0.85 + 0.2 * Math.sin(t * 9 + g.fase));
    c.moveTo(px + R, py);
    c.arc(px, py, R, 0, Math.PI * 2);
  }
  c.fill();
  c.restore();
}

// Fondo de la escalera de hormigón con escalones bajando, pasamanos amarillo, número de piso y luz de emergencia.
// desplazamiento: 0..N desplaza la pared/escalones para acompañar a quien corre hacia abajo.
export function escaleraFondo(c, t, { piso = "3", desplazamiento = 0 } = {}) {
  // pared institucional gris cálido
  c.fillStyle = "#c9ced6";
  c.fillRect(-400, -400, 1900, 2700);
  // franja verde grisáceo en parte baja siguiendo la pendiente de la escalera
  c.fillStyle = "#5f8c82";
  p.poligono(c, [[-400, 760 + desplazamiento * 0.4], [1500, 1520 + desplazamiento * 0.4], [1500, 2300], [-400, 2300]]);
  c.fill();
  // luz de emergencia amarilla en lo alto
  e.caja(c, 420, 560, 180, 52, 12, "#353c52", { plano: true, grosor: 6 });
  e.caja(c, 434, 572, 152, 28, 6, "#ffea78", { plano: true, sinBorde: true });
  const gl = c.createRadialGradient(510, 595, 20, 510, 780, 520);
  gl.addColorStop(0, "rgba(255,232,120,0.42)");
  gl.addColorStop(1, "rgba(255,232,120,0)");
  c.fillStyle = gl;
  c.fillRect(0, 480, 1080, 900);
  // letrero de número de piso
  e.caja(c, 165, 730, 130, 130, 14, "#353c52", { plano: true, grosor: 6 });
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", 74);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(piso, 230, 798);

  // escalones de hormigón bajando de izquierda-arriba hacia derecha-abajo
  for (let i = -2; i < 11; i++) {
    const sx = -100 + i * 118;
    const sy = 960 + i * 74;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(sx + 128, sy);
      g.lineTo(sx + 128, sy + 76);
      g.lineTo(sx + 200, sy + 76);
      g.lineTo(sx + 200, 2200);
      g.lineTo(sx, 2200);
      g.closePath();
    }, i % 2 ? "#aeb5c2" : "#9ea6b5", { plano: true, grosor: 6 });
    // franja antideslizante en cada borde
    c.fillStyle = "#485063";
    c.fillRect(sx + 10, sy + 2, 110, 10);
  }

  // pasamanos metálico amarillo con postes verticales
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 24;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-120, 810); c.lineTo(1180, 1620);
  for (let i = 0; i < 5; i++) {
    const px = 40 + i * 250;
    const py = 910 + i * 156;
    c.moveTo(px, py); c.lineTo(px, py + 230);
  }
  c.stroke();
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 12;
  c.stroke();
}

// Puerta metálica gris con cartel "BASEMENT" encima (x, y: esquina superior izquierda de la hoja).
// abierta: 0 (cerrada) a 1 (abierta dejando ver el pasillo cálido-amarillo del sótano).
export function puertaBasement(c, x, y, w = 230, h = 440, { abierta = 0 } = {}) {
  // cartel "BASEMENT" encima
  const cw = Math.max(220, w * 1.12);
  const cx = x + w / 2 - cw / 2;
  e.caja(c, cx, y - 92, cw, 64, 12, "#24473e", { plano: true, grosor: 6 });
  c.fillStyle = "#f2f7f5";
  c.font = e.letra("fuerte", Math.min(38, cw * 0.165));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("BASEMENT", x + w / 2, y - 59);

  // hueco interior cálido del sótano
  e.caja(c, x, y, w, h, 8, "#3e3a38", { plano: true, grosor: 8 });
  c.save();
  p.rectRedondo(c, x + 6, y + 6, w - 12, h - 12, 4);
  c.clip();
  const gi = c.createRadialGradient(x + w * 0.5, y + h * 0.45, 20, x + w * 0.5, y + h * 0.5, h * 0.65);
  gi.addColorStop(0, "#ffe48f");
  gi.addColorStop(1, "#594c38");
  c.fillStyle = gi;
  c.fillRect(x, y, w, h);
  // hoja de la puerta girando hacia dentro
  const hojaW = w * p.mezcla(1, 0.22, p.limita(abierta));
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(x + w, y);
    g.lineTo(x + w - hojaW, y + 18 * abierta);
    g.lineTo(x + w - hojaW, y + h - 18 * abierta);
    g.lineTo(x + w, y + h);
    g.closePath();
  }, "#7e8899", { grosor: 6 });
  // ventanita pequeña con rejilla si casi cerrada
  if (abierta < 0.7) {
    e.caja(c, x + w - hojaW * 0.72, y + 58, hojaW * 0.44, 96, 8, "#455269", { plano: true, grosor: 5 });
    // pomo/barra
    e.bola(c, x + w - hojaW + 30, y + h * 0.54, 14, "#ffc93c", { plano: true, grosor: 4 });
  }
  c.restore();
}

// El sótano completo: pared de bloques de hormigón, tuberías, estanterías con cajas y botellas,
// ventanita alta enrejada con rayos verdes que rebotan en el muro grueso, y lámpara cálida opcional.
// luz: "verde" | "oscura" | "calida".
// rayosVerdes: 0..1 dibuja haces verdes entrando por la ventanita y rebotando en el muro grueso.
// escaleraPuerta: true añade un tramo de escalera en el lado derecho para la escena "Do not run home".
export function sotano(c, t, {
  luz = "verde",
  rayosVerdes = 0,
  estanterias = true,
  ventana = true,
  escaleraPuerta = false,
} = {}) {
  const colPared = luz === "oscura" ? "#1d2233" : luz === "calida" ? "#6d6056" : "#56635e";
  const colBloq = luz === "oscura" ? "#262d42" : luz === "calida" ? "#7a6b60" : "#62706b";
  const colSuelo = luz === "oscura" ? "#141826" : luz === "calida" ? "#4e443d" : "#404a47";

  c.fillStyle = colPared;
  c.fillRect(-400, -400, 1900, 2700);
  // bloques de hormigón
  c.fillStyle = colBloq;
  for (let fil = 0; fil < 11; fil++) {
    const off = (fil % 2) * 85;
    for (let col = -1; col < 8; col++) {
      c.fillRect(col * 170 + off, 540 + fil * 95, 160, 86);
    }
  }
  // tubería industrial arriba
  e.caja(c, -200, 480, 1500, 34, 14, luz === "oscura" ? "#2f3852" : "#7e8694", { plano: true, grosor: 6 });

  // suelo de hormigón
  c.fillStyle = colSuelo;
  c.fillRect(-400, 1580, 1900, 800);
  c.fillStyle = "rgba(0,0,0,0.22)";
  c.fillRect(-400, 1576, 1900, 16);

  // cono cálido de lámpara colgante cuando luz === "calida"
  if (luz === "calida") {
    const gl = c.createRadialGradient(540, 620, 40, 540, 1180, 860);
    gl.addColorStop(0, "rgba(255,232,140,0.68)");
    gl.addColorStop(0.55, "rgba(255,196,100,0.22)");
    gl.addColorStop(1, "rgba(255,196,100,0)");
    c.fillStyle = gl;
    c.fillRect(-200, 400, 1500, 1500);
    // cable y pantalla de lámpara
    c.strokeStyle = "#2b2421";
    c.lineWidth = 8;
    c.beginPath(); c.moveTo(540, 300); c.lineTo(540, 550); c.stroke();
    e.pieza(c, (g) => p.poligonoRedondo(g, [[465, 610], [510, 545], [570, 545], [615, 610]], 12), "#3a454d", { plano: true, grosor: 6 });
    e.bola(c, 540, 618, 22, "#fff5b8", { plano: true, sinBorde: true });
  }

  // estanterías metálicas a la izquierda con cajas de cartón y garrafas de agua
  if (estanterias) {
    const osc = luz === "oscura" ? 0.45 : 1;
    c.save();
    c.globalAlpha = osc;
    // postes verticales
    for (const px of [48, 430]) {
      e.caja(c, px, 790, 22, 830, 6, "#464f63", { plano: true, grosor: 5 });
    }
    const baldas = [900, 1130, 1360, 1580];
    for (const by of baldas) {
      e.caja(c, 36, by, 430, 20, 6, "#6a748c", { plano: true, grosor: 5 });
    }
    // cajas de cartón y botellas
    e.caja(c, 80, 770, 155, 130, 8, "#b88754", { plano: true, grosor: 5 });
    e.caja(c, 255, 815, 145, 85, 8, "#a67546", { plano: true, grosor: 5 });
    e.caja(c, 84, 1005, 175, 125, 8, "#c2915c", { plano: true, grosor: 5 });
    // botellas/garrafas de agua
    for (const bx of [290, 350]) {
      e.caja(c, bx, 1015, 48, 115, 12, "#5cb4f2", { plano: true, grosor: 4 });
      e.caja(c, bx + 12, 998, 24, 18, 6, "#2c6ea8", { plano: true, grosor: 4 });
    }
    e.caja(c, 92, 1245, 220, 115, 8, "#a87948", { plano: true, grosor: 5 });
    e.caja(c, 115, 1465, 190, 115, 8, "#c2915c", { plano: true, grosor: 5 });
    c.restore();
  }

  // escalera al lado derecho subiendo hacia la salida (opcional para escena 08-casa)
  if (escaleraPuerta) {
    for (let i = 0; i < 6; i++) {
      e.caja(c, 580 + i * 75, 1530 - i * 85, 500, 90, 6, "#9ea4ad", { plano: true, grosor: 6 });
    }
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 22;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(540, 1250); c.lineTo(1060, 790);
    c.moveTo(580, 1220); c.lineTo(580, 1560);
    c.stroke();
    c.strokeStyle = "#ffc93c";
    c.lineWidth = 10;
    c.stroke();
  }

  // ventanita alta enrejada con espesor de muro grueso y rayos verdes que rebotan
  if (ventana) {
    const vx = 790, vy = 620, vw = 165, vh = 106;
    // marco grueso de hormigón (muro grueso en corte)
    e.caja(c, vx - 36, vy - 28, vw + 72, vh + 56, 10, "#3b4240", { plano: true, grosor: 7 });
    // cristal verdoso luminoso
    const colCristal = luz === "oscura" ? "#26362e" : "#b8ff54";
    e.caja(c, vx, vy, vw, vh, 6, colCristal, { plano: true, grosor: 6 });
    // barrotes de hierro
    c.fillStyle = "#2b3036";
    for (let i = 1; i <= 3; i++) c.fillRect(vx + (vw * i) / 4 - 4, vy, 8, vh);

    // rayos verdes entrando y rebotando en el grueso canto interior del muro
    if (rayosVerdes > 0.02) {
      c.save();
      c.globalAlpha = 0.85 * rayosVerdes;
      const haz = [
        [vx + 35, vy + vh, vx - 180, vy + vh + 240, vx - 280, vy + vh + 110],
        [vx + 82, vy + vh, vx - 95, vy + vh + 320, vx + 30, vy + vh + 440],
        [vx + 130, vy + vh, vx - 10, vy + vh + 250, vx - 150, vy + vh + 420],
      ];
      haz.forEach(([x0, y0, x1, y1, x2, y2], i) => {
        const osc = 16 * Math.sin(t * 4 + i * 1.8);
        e.trazo(c, (g) => {
          g.beginPath();
          g.moveTo(x0, y0);
          g.lineTo(x1 + osc, y1);
        }, { papel: "#a8ff33", grosor: 18, opacidad: 0.42 });
        e.flecha(c, x0, y0, x1 + osc, y1, { u: 1, papel: "#d6ff75", grosor: 10 });
        e.flecha(c, x1 + osc, y1, x2 + osc, y2, { u: 0.72 + 0.18 * Math.sin(t * 5 + i), papel: "#9be82a", grosor: 8 });
      });
      c.restore();
    }
  }
}

// Chaqueta verde azulada de Teo fuera de su cuerpo, centrada en (x, y) con ancho w.
// motas: 0..1 pinta motitas brillantes pegadas en la tela. aplasta: 0..1 la encoge como hecha un ovillo.
export function chaqueta(c, x, y, w = 220, { ang = 0, motas = 1, t = 0, aplasta = 0 } = {}) {
  const s = w / 220;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s * (1 - 0.18 * aplasta), s * (1 - 0.35 * aplasta));
  e.objeto(c, (c) => {
    // mangas y torso
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [-68, -76], [-116, 18], [-82, 46], [-56, -12],
      [-58, 92], [58, 92], [56, -12], [82, 46],
      [116, 18], [68, -76], [28, -94], [-28, -94],
    ], 16), "#17b3a3", { grosor: 7 });
    // franja blanca del pecho
    c.fillStyle = "#ffffff";
    c.fillRect(-52, -16, 104, 26);
    // cremallera central y cuello
    c.strokeStyle = "#1f1b3d";
    c.lineWidth = 6;
    c.beginPath(); c.moveTo(0, -88); c.lineTo(0, 90); c.stroke();
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-34, -96], [34, -96], [22, -72], [-22, -72]], 8), "#138f82", { plano: true, grosor: 5 });
    // motitas radiactivas pegadas a la chaqueta
    if (motas > 0.02) {
      motitas(c, -86, -68, 172, 148, t, { cantidad: Math.round(18 * motas), opacidad: motas, escala: 0.9 });
    }
  });
  c.restore();
}

// Bolsa de basura negra apoyada en su base (x, y + h/2) o centrada en (x, y) con tamaño w x h.
// abierta: 0..1 muestra la boca abierta (se puede dibujar la chaqueta antes de bolsaBasuraFrente).
// anudada: 0..1 cierra el cuello con dos orejas anudadas arriba. llena: 0..1 abomba la bolsa.
export function bolsaBasuraAtras(c, x, y, w = 260, h = 300, { abierta = 1 } = {}) {
  const bx = x - w / 2, by = y - h / 2;
  // boca trasera abierta (interior oscuro)
  if (abierta > 0.05) {
    e.pieza(c, (g) => p.ovalo(g, x, by + 26, w * 0.42 * (0.4 + 0.6 * abierta), 34 * abierta), "#161926", { plano: true, grosor: 6 });
  }
}

export function bolsaBasura(c, x, y, w = 260, h = 300, { abierta = 1, anudada = 0, llena = 0, transparenciaMotas = 0, t = 0 } = {}) {
  const bx = x - w / 2, by = y - h / 2;
  const panza = w * (0.5 + 0.14 * llena);
  e.objeto(c, (c) => {
    // orejas del nudo cuando se anuda
    if (anudada > 0.05) {
      const k = p.limita(anudada);
      e.pieza(c, (g) => p.poligonoRedondo(g, [
        [x - 8, by + 32], [x - 74 * k, by - 28 * k], [x - 24 * k, by - 36 * k], [x, by + 16],
      ], 14), "#2b3042", { grosor: 6 });
      e.pieza(c, (g) => p.poligonoRedondo(g, [
        [x + 8, by + 32], [x + 74 * k, by - 28 * k], [x + 24 * k, by - 36 * k], [x, by + 16],
      ], 14), "#2b3042", { grosor: 6 });
    }
    // cuerpo principal plástico brillante
    const bocaW = w * p.mezcla(0.42, 0.14, p.limita(anudada));
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x - bocaW, by + 24);
      g.bezierCurveTo(x - panza * 1.15, by + h * 0.42, x - panza * 1.05, by + h * 0.96, x - w * 0.34, by + h);
      g.lineTo(x + w * 0.34, by + h);
      g.bezierCurveTo(x + panza * 1.05, by + h * 0.96, x + panza * 1.15, by + h * 0.42, x + bocaW, by + 24);
      g.closePath();
    }, "#262b3d", { grosor: 7, sombraEn: 24 });
    // brillo plástico curvo
    c.strokeStyle = "rgba(180,196,230,0.34)";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - w * 0.28, by + h * 0.32);
    c.quadraticCurveTo(x - w * 0.38, by + h * 0.56, x - w * 0.22, by + h * 0.8);
    c.stroke();
    // banda del cuello / lazo de cierre
    if (anudada > 0.2) {
      e.caja(c, x - bocaW - 10, by + 16, bocaW * 2 + 20, 22, 10, "#434c69", { plano: true, grosor: 5 });
    }
    // motitas radiactivas apenas visibles atrapadas dentro
    if (transparenciaMotas > 0.02) {
      motitas(c, x - w * 0.34, by + h * 0.35, w * 0.68, h * 0.46, t, { cantidad: 16, opacidad: transparenciaMotas, escala: 0.72 });
    }
  });
}

// Manta de cuadros cálidos con flecos (para los hombros de Teo en la escena 11).
// (x, y) es el centro superior sobre los hombros.
export function manta(c, x, y, w = 310, h = 220) {
  c.save();
  c.translate(x, y);
  e.objeto(c, (c) => {
    const forma = (g) => {
      g.beginPath();
      g.moveTo(-w * 0.36, 0);
      g.lineTo(w * 0.36, 0);
      g.quadraticCurveTo(w * 0.54, h * 0.35, w * 0.5, h);
      g.lineTo(-w * 0.5, h);
      g.quadraticCurveTo(-w * 0.54, h * 0.35, -w * 0.36, 0);
      g.closePath();
    };
    e.pieza(c, forma, "#d9534f", { grosor: 7 });
    // cuadros cálidos recortados dentro
    c.save();
    forma(c);
    c.clip();
    c.fillStyle = "#f7e6c4";
    for (let i = -2; i <= 2; i++) c.fillRect(i * 68 - 10, 0, 20, h);
    for (let j = 0; j < 4; j++) c.fillRect(-w, j * 58 + 16, w * 2, 18);
    c.fillStyle = "rgba(44,92,82,0.45)";
    for (let i = -2; i <= 2; i++) c.fillRect(i * 68 + 20, 0, 8, h);
    c.restore();
    // borde de flecos cortos abajo
    c.strokeStyle = "#f7e6c4";
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const fx = -w * 0.44 + (w * 0.88 * i) / 9;
      c.moveTo(fx, h + 2);
      c.lineTo(fx, h + 18);
    }
    c.stroke();
  });
  c.restore();
}

// Radio de emergencia pequeña de manivela centrada en (x, y) con ancho w.
// giroManivela: ángulo en radianes. ondas: 0..1 dibuja ondas de sonido saliendo del altavoz/antena.
export function radio(c, x, y, w = 220, { giroManivela = 0, ondas = 0, t = 0 } = {}) {
  const s = w / 220, h = 148;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  e.objeto(c, (c) => {
    // antena telescópica larga inclinada
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(64, -h / 2 + 12);
      g.lineTo(132, -h / 2 - 120);
    }, { papel: "#c8d3e6", grosor: 8 });
    e.bola(c, 132, -h / 2 - 120, 10, "#ff5c5c", { plano: true, grosor: 4 });
    // asa superior
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(-66, -h / 2 + 8);
      g.lineTo(-66, -h / 2 - 24);
      g.lineTo(54, -h / 2 - 24);
      g.lineTo(54, -h / 2 + 8);
    }, { papel: "#59301e", grosor: 12 });
    // carcasa principal marrón
    e.caja(c, -w / 2, -h / 2, 220, h, 22, "#8f4e32", { grosor: 7, sombraEn: 16 });
    // panel frontal crema
    e.caja(c, -w / 2 + 16, -h / 2 + 16, 188, h - 32, 14, "#f2e4cc", { plano: true, grosor: 5 });
    // altavoz circular perforado a la izquierda
    e.bola(c, -42, 4, 42, "#3a2e2b", { plano: true, grosor: 5 });
    c.fillStyle = "#826b62";
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      if (i * i + j * j <= 5) { p.circulo(c, -42 + i * 11, 4 + j * 11, 3.2); c.fill(); }
    }
    // dial de sintonía ámbar con aguja roja a la derecha
    e.caja(c, 18, -32, 66, 36, 8, "#262b3d", { plano: true, grosor: 4 });
    c.strokeStyle = "#ffd966";
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(26, -14); c.lineTo(76, -14); c.stroke();
    c.fillStyle = "#ff4757";
    c.fillRect(46 + 10 * Math.sin(giroManivela * 0.4), -28, 5, 28);
    // botones pequeños
    e.bola(c, 34, 28, 12, "#d95b4a", { plano: true, grosor: 4 });
    e.bola(c, 68, 28, 12, "#3e4661", { plano: true, grosor: 4 });
    // manivela lateral giratoria
    const mx = 110, my = 8;
    const bx = mx + 26 + Math.cos(giroManivela) * 32;
    const by = my + Math.sin(giroManivela) * 44;
    e.bola(c, mx, my, 12, "#3e4661", { plano: true, grosor: 4 });
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(mx, my);
      g.lineTo(bx, by);
    }, { papel: "#c5cfe0", grosor: 11 });
    e.caja(c, bx - 10, by - 12, 34, 24, 10, "#4c2c1e", { plano: true, grosor: 4 });
  });
  if (ondas > 0.02) {
    e.ondas(c, -42, -90, t, { n: 3, r0: 44, paso: 34, ang: -Math.PI / 2, abre: 1.5, papel: "acento", grosor: 9, velocidad: 1.2 });
  }
  c.restore();
}

// Botellas de agua y caja de galletas apoyadas en (x, sueloY).
export function provisiones(c, x, sueloY, escala = 1) {
  c.save();
  c.translate(x, sueloY);
  c.scale(escala, escala);
  sombra(c, 0, 4, 128, 0.25);
  e.objeto(c, (c) => {
    // dos botellas de agua azules
    for (const [bx, bh] of [[-86, 134], [-34, 122]]) {
      e.caja(c, bx, -bh, 44, bh, 12, "#6ec0fa", { plano: true, grosor: 5 });
      e.caja(c, bx + 11, -bh - 18, 22, 18, 6, "#2c6ea8", { plano: true, grosor: 4 });
      c.fillStyle = "#ffffff";
      c.fillRect(bx + 3, -bh * 0.62, 38, 26);
      c.fillStyle = "rgba(255,255,255,0.45)";
      c.fillRect(bx + 8, -bh + 12, 8, bh - 24);
    }
    // caja de galletas abierta con galletas asomando
    e.bola(c, 48, -96, 22, "#d9923d", { plano: true, grosor: 4 });
    e.bola(c, 78, -90, 22, "#e0a04a", { plano: true, grosor: 4 });
    e.caja(c, 18, -88, 92, 88, 10, "#ff9933", { grosor: 6, sombraEn: 10 });
    c.fillStyle = "#ffe6b3";
    p.rectRedondo(c, 30, -64, 68, 38, 8);
    c.fill();
  });
  c.restore();
}

// Globo de pensamiento en forma de nube con bolitas hacia (colaX, colaY).
// dentro(c) pinta lo que aparece recortado dentro de la nube.
export function globoPensamiento(c, x, y, r, colaX, colaY, dentro, { k = 1 } = {}) {
  if (k <= 0.02) return;
  const s = p.rebota(p.limita(k));
  // bolitas de conexión desde la cabeza hacia la nube
  for (let i = 0; i < 3; i++) {
    const u = (i + 1) / 4;
    const bx = p.mezcla(colaX, x, u);
    const by = p.mezcla(colaY, y, u * 0.88);
    e.bola(c, bx, by, (10 + i * 10) * s, "#ffffff", { plano: true, grosor: 5 });
  }
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const nubeCamino = (g) => {
    const bultos = [[-0.58, -0.04, 0.56], [-0.24, -0.34, 0.6], [0.28, -0.32, 0.58], [0.58, -0.02, 0.54], [0.34, 0.34, 0.55], [-0.28, 0.34, 0.54]];
    g.beginPath();
    for (const [dx, dy, rr] of bultos) {
      g.moveTo(dx * r + rr * r, dy * r);
      g.arc(dx * r, dy * r, rr * r, 0, Math.PI * 2);
    }
  };
  e.pieza(c, nubeCamino, "#ffffff", { plano: true, grosor: 9 });
  if (dentro) {
    c.save();
    p.circulo(c, 0, 0, r * 0.78);
    c.clip();
    dentro(c);
    c.restore();
  }
  c.restore();
}

// Mini escena de la casa y mamá en la cocina (para meter dentro de globoPensamiento).
export function casaMama(c, r, t) {
  c.fillStyle = "#ffe5be";
  c.fillRect(-r, -r, r * 2, r * 2);
  // ventana con cielo azul
  e.caja(c, -r * 0.62, -r * 0.56, r * 0.52, r * 0.42, 8, "#8fdcff", { plano: true, grosor: 5 });
  c.strokeStyle = "#ffffff";
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(-r * 0.36, -r * 0.56); c.lineTo(-r * 0.36, -r * 0.14); c.stroke();
  // Mamá saludando preocupada con delantal
  p.persona(c, e, {
    x: r * 0.18,
    suelo: r * 0.92,
    alto: r * 1.18,
    quien: MAMA,
    pose: "saluda",
    cara: "preocupado",
    mira: -0.2,
    t,
    delante: (cc, rr) => delantal(cc, rr, r * 1.18),
  });
  // encimera cálida delante
  e.caja(c, -r, r * 0.42, r * 2, r * 0.55, 6, "#8c573c", { plano: true, grosor: 5 });
  e.caja(c, -r, r * 0.4, r * 2, r * 0.08, 4, "#f5efe2", { plano: true, grosor: 4 });
}

// El portal del edificio de día: luminoso, mármol claro, puertas dobles de ascensor, escalera, buzones y dos plantas.
// puertas: 0 (cerradas) a 1 (abiertas dejando ver la cabina iluminada).
export function portal(c, t, { puertas = 0 } = {}) {
  // pared luminosa crema cálida
  c.fillStyle = "#f5efe2";
  c.fillRect(-400, -400, 1900, 2000);
  // franja decorativa mármol suave arriba y abajo
  c.fillStyle = "#e6dcc8";
  c.fillRect(-400, 1340, 1900, 210);
  // haz de sol diurno entrando por la ventana
  c.save();
  c.fillStyle = "rgba(255,248,200,0.38)";
  p.poligono(c, [[0, 320], [320, 320], [640, 1650], [180, 1650]]);
  c.fill();
  c.restore();

  // buzones metálicos a la izquierda
  e.caja(c, 16, 1020, 134, 340, 12, "#8e9bb2", { plano: true, grosor: 6 });
  for (let fil = 0; fil < 4; fil++) for (let col = 0; col < 2; col++) {
    const bx = 28 + col * 58, by = 1040 + fil * 76;
    e.caja(c, bx, by, 48, 60, 6, "#c2ccde", { plano: true, grosor: 4 });
    c.fillStyle = "#3e4661";
    c.fillRect(bx + 10, by + 12, 28, 6);
  }

  // escalera a la derecha con letrero "STAIRS"
  e.caja(c, 745, 635, 210, 62, 12, "#24473e", { plano: true, grosor: 6 });
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", 36);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("STAIRS", 850, 667);
  // vano de la escalera luminoso
  c.fillStyle = "#d9d1c0";
  c.fillRect(685, 890, 460, 640);
  for (let i = 0; i < 6; i++) {
    e.caja(c, 690 + i * 24, 1460 - i * 86, 480, 86, 6, i % 2 ? "#f0e8d6" : "#e3d9c3", { plano: true, grosor: 5 });
  }
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 20;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(690, 1320); c.lineTo(1140, 920);
  c.stroke();
  c.strokeStyle = "#d8e0ed";
  c.lineWidth = 9;
  c.stroke();

  // ascensor: puertas dobles de acero (x: 180..560, y: 920..1535)
  const ax = 180, ay = 920, aw = 380, ah = 615;
  // indicador de piso arriba ("L" / "1")
  e.caja(c, 310, 790, 120, 74, 14, "#24293d", { plano: true, grosor: 6 });
  c.fillStyle = "#37c98b";
  c.font = e.letra("fuerte", 44);
  c.fillText("L", 370, 829);

  // interior cálido iluminado de la cabina abierta
  const half = aw / 2;
  const abra = half * 0.9 * p.limita(puertas);
  c.save();
  c.beginPath();
  c.rect(ax, ay, aw, ah);
  c.clip();
  c.fillStyle = "#dce6f5";
  c.fillRect(ax, ay, aw, ah);
  c.fillStyle = "#fff8d6";
  c.fillRect(ax + 40, ay + 12, aw - 80, 26);
  c.fillStyle = "#8a96b0";
  c.fillRect(ax + 20, ay + 360, aw - 40, 18);
  // hojas metálicas abriéndose
  e.caja(c, ax - abra, ay, half - 2, ah, 4, "#aebbd4", { plano: true, grosor: 6 });
  e.caja(c, ax + half + 2 + abra, ay, half - 2, ah, 4, "#a2b0c9", { plano: true, grosor: 6 });
  c.restore();
  // marco de latón del ascensor
  c.strokeStyle = "#b88a44";
  c.lineWidth = 20;
  c.strokeRect(ax - 8, ay - 8, aw + 16, ah + 10);
  // botón de llamada encendido a la derecha del ascensor
  e.caja(c, 588, 1185, 42, 74, 10, "#4c5673", { plano: true, grosor: 5 });
  e.bola(c, 609, 1222, 12, "#ffe26a", { plano: true, grosor: 3 });

  // suelo de mármol claro con perspectiva
  c.fillStyle = "#ece7db";
  c.fillRect(-400, 1525, 1900, 700);
  c.strokeStyle = "#d4cbb8";
  c.lineWidth = 4;
  c.beginPath();
  for (let i = -3; i < 10; i++) {
    c.moveTo(540 + (i - 3) * 185, 1525);
    c.lineTo(540 + (i - 3) * 340, 2200);
  }
  c.moveTo(-400, 1630); c.lineTo(1500, 1630);
  c.moveTo(-400, 1790); c.lineTo(1500, 1790);
  c.stroke();

  // dos plantas en maceta de terracota (una junto al ascensor, otra junto a la escalera)
  for (const [px, py, s] of [[118, 1565, 0.92], [652, 1560, 0.9]]) {
    c.save();
    c.translate(px, py);
    c.scale(s, s);
    sombra(c, 0, 8, 52, 0.18);
    for (const [ang, h] of [[-0.45, 96], [-0.15, 128], [0.18, 120], [0.46, 92]]) {
      c.save();
      c.translate(0, -80);
      c.rotate(ang + 0.04 * Math.sin(t * 2 + px));
      e.pieza(c, (g) => p.ovalo(g, 0, -h * 0.55, 22, h * 0.55), "#37b56b", { plano: true, grosor: 5 });
      c.restore();
    }
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-44, -84], [44, -84], [34, 0], [-34, 0]], 8), "#cc6c47", { grosor: 6 });
    e.caja(c, -48, -96, 96, 20, 8, "#d97a54", { plano: true, grosor: 5 });
    c.restore();
  }
}
