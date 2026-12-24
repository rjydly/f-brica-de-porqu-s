// Lo que comparten las escenas de «Your short friend doesn't get Christmas off».
// Estilo «viva»: colores claros y vivos, contorno azul noche (#1f1b3d) y sombra propia en cada pieza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ============================================================================
// PERSONAJES (siempre la misma ropa en todo el vídeo)
// ============================================================================
// Bruno: el amigo alto (1020-1080 px entero, 1250 plano medio, 1520 primer plano).
export const BRUNO = { ...p.GENTE.bruno, pantalon: "#35405a" };

// Toby: el amigo bajito (700-740 px junto a Bruno, 1280 plano medio, 1600 primer plano).
export const TOBY = {
  piel: "morena",
  pelo: "punta",
  colorPelo: "#2c2029",
  ropa: "#e04848",
  franja: "#ffd84d",
  pantalon: "#2b2f4a",
  zapatos: "#2b2f4a",
};
// El mismo Toby con su abrigo oscuro de invierno (escena 1).
export const TOBY_ABRIGO = { ...TOBY, ropa: "#2b2f4a", franja: "#4b527c" };

// Elfos del taller del Polo Norte (escena 11), para usar con p.persona.
const ELFOS_PALETA = [
  { piel: "clara", pelo: "corto", colorPelo: "#c96e2a", ropa: "#23a86b", franja: "#ffc93c", pantalon: "#e04848", zapatos: "#6f4635" },
  { piel: "morena", pelo: "rizado", colorPelo: "#2c2029", ropa: "#e04848", franja: "#ffffff", pantalon: "#23a86b", zapatos: "#4f3224" },
  { piel: "media", pelo: "mono", colorPelo: "#5a3228", ropa: "#1f9460", franja: "#ff5c5c", pantalon: "#2b2f4a", zapatos: "#ffc93c" },
  { piel: "oscura", pelo: "afro", colorPelo: "#1e1620", ropa: "#d94444", franja: "#ffd84d", pantalon: "#1d7a50", zapatos: "#6f4635" },
  { piel: "clara", pelo: "punta", colorPelo: "#d9952f", ropa: "#2ab373", franja: "#ffffff", pantalon: "#c73c46", zapatos: "#4f3224" },
];
export const elfoQuien = (i) => ELFOS_PALETA[((i % ELFOS_PALETA.length) + ELFOS_PALETA.length) % ELFOS_PALETA.length];

export const COLORES_REGALO = [
  ["#ff5c5c", "#ffc93c"],
  ["#3aa0ff", "#ffffff"],
  ["#37c98b", "#ff5c5c"],
  ["#ffc93c", "#e04848"],
  ["#9a6bd6", "#ffd84d"],
];

// ============================================================================
// UTILIDADES VISUALES (sombras, destellos, nieve, guirnaldas, placas STEP)
// ============================================================================
// sombra(c, x, y, rx, ry?, opacidad?): elipse de contacto apoyada en (x, y).
export function sombra(c, x, y, rx, ry = rx * 0.17, opacidad = 0.22) {
  c.save();
  c.fillStyle = `rgba(31,27,61,${opacidad})`;
  p.ovalo(c, x, y, Math.max(1, rx), Math.max(1, ry));
  c.fill();
  c.restore();
}

// destello(c, x, y, r, color?, giro?, opacidad?): estrella brillante de 4 puntas centrada en (x, y).
export function destello(c, x, y, r, color = "#fff6b8", giro = 0, opacidad = 1) {
  if (r < 1 || opacidad <= 0.01) return;
  const k = r * 0.24;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(giro);
  c.beginPath();
  c.moveTo(0, -r);
  c.quadraticCurveTo(k * 0.6, -k * 0.6, r, 0);
  c.quadraticCurveTo(k * 0.6, k * 0.6, 0, r);
  c.quadraticCurveTo(-k * 0.6, k * 0.6, -r, 0);
  c.quadraticCurveTo(-k * 0.6, -k * 0.6, 0, -r);
  c.closePath();
  c.fillStyle = color;
  c.fill();
  c.lineWidth = Math.max(2, Math.min(5, r * 0.12));
  c.strokeStyle = "rgba(31,27,61,0.22)";
  c.stroke();
  c.restore();
}

const rn = p.azar("nieve-comun");
const COPOS = Array.from({ length: 85 }, () => ({
  x: rn.entre(0, 1),
  y: rn.entre(0, 1),
  r: rn.entre(5, 13),
  v: rn.entre(0.7, 1.35),
  f: rn.entre(0, Math.PI * 2),
  w: rn.entre(18, 42),
  capa: rn() > 0.45 ? 1 : 0,
}));

// nieve(c, t, opts): copos cayendo de forma continua y determinista (en 2 caminos, muy rápido).
// borde: true dibuja halo azulado sutil para que se lea también sobre paredes claras.
export function nieve(c, t, { n = 65, viento = 26, vel = 120, y0 = -60, y1 = 1980, x0 = -80, x1 = 1160, tam = 1, opacidad = 0.92, borde = false } = {}) {
  const W = x1 - x0, H = y1 - y0, total = Math.min(COPOS.length, Math.max(0, Math.round(n)));
  c.save();
  for (const capa of [0, 1]) {
    c.beginPath();
    for (let i = 0; i < total; i++) {
      const f = COPOS[i];
      if (f.capa !== capa) continue;
      const py = y0 + (((f.y * H + t * vel * f.v) % H) + H) % H;
      const px = x0 + (((f.x * W + t * viento * f.v + Math.sin(t * 2.1 * f.v + f.f) * f.w) % W) + W) % W;
      const R = Math.max(1, f.r * tam * (capa ? 1 : 0.65));
      c.moveTo(px + R, py);
      c.arc(px, py, R, 0, Math.PI * 2);
    }
    c.globalAlpha = opacidad * (capa ? 1 : 0.6);
    if (borde) {
      c.strokeStyle = "#8abde3";
      c.lineWidth = 4;
      c.stroke();
    }
    c.fillStyle = "#ffffff";
    c.fill();
  }
  c.restore();
}

// guirnalda(c, x0, y0, x1, y1, t, opts): tira de luces navideñas entre dos puntos con comba y parpadeo suave.
export function guirnalda(c, x0, y0, x1, y1, t, { comba = 55, n = 9, tam = 1 } = {}) {
  const colores = ["#ff5c5c", "#ffc93c", "#3aa0ff", "#37c98b"];
  const pts = [];
  for (let i = 0; i <= n + 1; i++) {
    const u = i / (n + 1);
    pts.push([p.mezcla(x0, x1, u), p.mezcla(y0, y1, u) + 4 * comba * u * (1 - u)]);
  }
  c.save();
  p.linea(c, pts, true);
  c.lineWidth = 7 * tam;
  c.strokeStyle = e.color.contorno;
  c.lineCap = "round";
  c.stroke();
  for (let i = 1; i <= n; i++) {
    const [bx, by] = pts[i];
    const brilla = 0.62 + 0.38 * Math.sin(t * 4.2 + i * 1.4);
    const col = colores[(i - 1) % colores.length];
    c.fillStyle = p.alfa(col, 0.32 * brilla);
    p.circulo(c, bx, by + 18 * tam, 26 * tam);
    c.fill();
    c.fillStyle = e.color.contorno;
    p.rectRedondo(c, bx - 7 * tam, by - 2 * tam, 14 * tam, 13 * tam, 4 * tam);
    c.fill();
    c.beginPath();
    c.ellipse(bx, by + 18 * tam, 11 * tam, 14 * tam, 0, 0, Math.PI * 2);
    c.fillStyle = p.mezclaColor(col, "#ffffff", 0.35 * brilla);
    c.fill();
    c.lineWidth = 4 * tam;
    c.strokeStyle = e.color.contorno;
    c.stroke();
    c.fillStyle = "rgba(255,255,255,0.85)";
    p.circulo(c, bx - 3.5 * tam, by + 13 * tam, 3.2 * tam);
    c.fill();
  }
  c.restore();
}

// placaPaso(c, x, y, n, opts): etiqueta "STEP 1" .. "STEP 4" centrada en (x, y).
export function placaPaso(c, x, y, n, { scale = 1, opacidad = 1, papel = "#ff5c5c" } = {}) {
  if (opacidad <= 0.01 || scale <= 0.01) return;
  const txt = `STEP ${n}`;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.scale(scale, scale);
  c.font = e.letra("fuerte", 62);
  const w = c.measureText(txt).width + 82, h = 104;
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, -w / 2, -h / 2, w, h, 30), papel, { grosor: 8, sombraEn: 12 });
    g.strokeStyle = "#ffc93c";
    g.lineWidth = 6;
    p.rectRedondo(g, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 20);
    g.stroke();
    g.fillStyle = "#ffffff";
    g.font = e.letra("fuerte", 62);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(txt, 0, 3);
  });
  c.restore();
}

// ============================================================================
// ACCESORIOS DE TOBY Y ELFOS (gafas de sol negras y gorro puntiagudo verde)
// ============================================================================
// gafasSol(c, r, opts): gafas negras con reflejo blanco encajadas sobre los ojos de p.persona.
// r es el objeto devuelto por p.persona ({ cabeza, radio }).
// mira / miraY siguen la orientación de la cara; baja desplaza las gafas al ponérselas.
export function gafasSol(c, r, { mira = 0, miraY = 0, brillo = 0, baja = 0, ang = 0, opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  const R = r.radio;
  const cx = r.cabeza[0] + mira * R * 0.22;
  const cy = r.cabeza[1] + R * 0.06 + miraY * R * 0.14 - baja * R * 0.55;
  const ancho = R * 1.54;
  const lw = ancho * 0.43, lh = R * 0.56, puente = ancho * 0.09;

  c.save();
  c.globalAlpha *= opacidad;
  c.translate(cx, cy);
  c.rotate(ang);

  // patillas suaves hacia los lados
  c.strokeStyle = e.color.contorno;
  c.lineWidth = Math.max(5, R * 0.09);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-lw - puente * 0.4, -lh * 0.32);
  c.lineTo(-R * 0.92, -lh * 0.2);
  c.moveTo(lw + puente * 0.4, -lh * 0.32);
  c.lineTo(R * 0.92, -lh * 0.2);
  c.stroke();

  // montura y puente
  const lente = (g, s) => {
    const lx = s * (puente / 2 + lw / 2);
    const xL = lx - lw / 2, xR = lx + lw / 2;
    g.beginPath();
    g.moveTo(xL + lw * 0.06, -lh * 0.5);
    g.lineTo(xR - lw * 0.06, -lh * 0.5);
    g.quadraticCurveTo(xR + lw * 0.06, -lh * 0.46, xR - lw * 0.02, lh * 0.22);
    g.bezierCurveTo(xR - lw * 0.06, lh * 0.66, xL + lw * 0.06, lh * 0.66, xL + lw * 0.02, lh * 0.22);
    g.quadraticCurveTo(xL - lw * 0.06, -lh * 0.46, xL + lw * 0.06, -lh * 0.5);
    g.closePath();
  };
  c.fillStyle = "#16132e";
  p.rectRedondo(c, -puente * 0.9, -lh * 0.44, puente * 1.8, lh * 0.24, 6);
  c.fill();
  for (const s of [-1, 1]) {
    e.pieza(c, (g) => lente(g, s), "#1e1b3a", { plano: true, grosor: Math.max(4, R * 0.055) });
    c.save();
    lente(c, s);
    c.clip();
    const ox = s * (puente / 2 + lw / 2);
    const des = (brillo % 1) * lw * 0.45 - lw * 0.12;
    c.fillStyle = "rgba(255,255,255,0.68)";
    p.poligono(c, [
      [ox - lw * 0.28 + des, -lh * 0.58],
      [ox - lw * 0.04 + des, -lh * 0.58],
      [ox - lw * 0.34 + des, lh * 0.72],
      [ox - lw * 0.55 + des, lh * 0.72],
    ]);
    c.fill();
    c.fillStyle = "rgba(180,220,255,0.38)";
    p.poligono(c, [
      [ox + lw * 0.06 + des, -lh * 0.58],
      [ox + lw * 0.17 + des, -lh * 0.58],
      [ox - lw * 0.12 + des, lh * 0.72],
      [ox - lw * 0.22 + des, lh * 0.72],
    ]);
    c.fill();
    c.restore();
  }
  c.restore();
}

// gorroElfo(c, x, y, w, opts): gorro verde puntiagudo con borde blanco mullido y pompón blanco.
// (x, y) = centro del borde inferior del gorro (sobre la frente o el perchero).
// w: ancho del borde; dobla: curvatura de la punta (-1 izq .. 1 der); pompon: rebote vertical.
export function gorroElfo(c, x, y, w, { ang = 0, dobla = 0.42, pompon = 0, escala = 1, opacidad = 1, t = 0 } = {}) {
  if (opacidad <= 0.01 || escala <= 0.01 || w < 4) return;
  const h = w * 0.98;
  const bend = dobla * w * 0.52 + Math.sin(t * 2.4) * w * 0.025;
  const tipX = bend * 1.15;
  const tipY = -h * (1 - 0.14 * Math.abs(dobla)) + Math.abs(dobla) * w * 0.08;
  const grosor = Math.max(4, Math.min(9, w * 0.028));

  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);
  c.scale(escala, escala);

  // cono de fieltro verde esmeralda
  const cono = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.44, -w * 0.08);
    g.bezierCurveTo(-w * 0.36, -h * 0.52, -w * 0.12 + bend * 0.55, -h * 0.88, tipX, tipY);
    g.bezierCurveTo(w * 0.12 + bend * 0.42, -h * 0.72, w * 0.38, -h * 0.42, w * 0.44, -w * 0.08);
    g.closePath();
  };
  e.pieza(c, cono, "#23a86b", { grosor, sombraEn: Math.max(6, w * 0.07) });

  // costura dorada decorativa y brillo de tela dentro del cono
  c.save();
  cono(c);
  c.clip();
  c.strokeStyle = "rgba(255,255,255,0.28)";
  c.lineWidth = Math.max(4, w * 0.055);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-w * 0.28, -w * 0.14);
  c.quadraticCurveTo(-w * 0.16, -h * 0.52, tipX * 0.55, tipY * 0.82);
  c.stroke();
  // cenefa zig-zag dorada junto al borde
  c.strokeStyle = "#ffc93c";
  c.lineWidth = Math.max(3, w * 0.025);
  c.lineJoin = "round";
  c.beginPath();
  for (let i = 0; i <= 8; i++) {
    const px = -w * 0.48 + (w * 0.96 * i) / 8;
    const py = -w * (i % 2 ? 0.28 : 0.18);
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.stroke();
  c.restore();

  // pompón blanco mullido en la punta
  const pr = Math.max(6, w * 0.145);
  const px = tipX + Math.sin(t * 5) * pr * 0.08;
  const py = tipY - pompon * w * 0.08;
  e.pieza(c, (g) => {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = px + Math.cos(a) * pr * 0.44, by = py + Math.sin(a) * pr * 0.44;
      g.moveTo(bx + pr * 0.62, by);
      g.arc(bx, by, pr * 0.62, 0, Math.PI * 2);
    }
    g.moveTo(px + pr * 0.65, py);
    g.arc(px, py, pr * 0.65, 0, Math.PI * 2);
  }, "#ffffff", { grosor: Math.max(4, grosor * 0.85), sombraEn: Math.max(4, pr * 0.28) });

  // banda de peluche blanco ondulado (borde inferior)
  const fr = w * 0.135;
  e.pieza(c, (g) => {
    g.beginPath();
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      const bx = p.mezcla(-w * 0.46, w * 0.46, u);
      const by = -w * 0.07 - Math.sin(u * Math.PI) * w * 0.055;
      const br = fr * (i === 0 || i === 6 ? 0.92 : 1.05);
      g.moveTo(bx + br, by);
      g.arc(bx, by, br, 0, Math.PI * 2);
    }
    p.rectRedondo(g, -w * 0.46, -w * 0.17, w * 0.92, w * 0.18, w * 0.08, false);
  }, "#ffffff", { grosor, sombraEn: Math.max(5, w * 0.04) });

  // pequeñas bayas de acebo en el lado derecho del borde
  const hx = w * 0.27, hy = -w * 0.11;
  c.fillStyle = "#1d8c59";
  c.strokeStyle = e.color.contorno;
  c.lineWidth = Math.max(2.5, grosor * 0.55);
  for (const s of [-1, 1]) {
    p.ovalo(c, hx + s * w * 0.055, hy - w * 0.015, w * 0.055, w * 0.025, s * 0.45);
    c.fill();
    c.stroke();
  }
  for (const [dx, dy] of [[0, -0.022], [-0.022, 0.012], [0.022, 0.012]]) {
    p.circulo(c, hx + dx * w, hy + dy * w, Math.max(3, w * 0.028));
    c.fillStyle = "#ff3b4e";
    c.fill();
    c.stroke();
  }
  c.restore();
}

// ponGorroElfo(c, r, opts): encaja el gorro verde sobre la cabeza devuelta por p.persona.
export function ponGorroElfo(c, r, { alza = 0, ang = -0.05, dobla = 0.46, pompon = 0, opacidad = 1, t = 0 } = {}) {
  const R = r.radio;
  gorroElfo(c, r.cabeza[0], r.cabeza[1] - R * 0.52 - alza, R * 2.28, { ang, dobla, pompon, opacidad, t });
}

// ============================================================================
// REGALOS, PAPEL DE ENVOLVER Y CINTA ADHESIVA
// ============================================================================
// regalo(c, x, y, w, h, opts): caja de regalo o cartón vacío abierto.
// (x, y) = centro de la BASE (se apoya en y sin flotar).
// abierta: 0 = envuelto con lazo, >0 (0..1) = caja de cartón marrón vacía con solapas abiertas.
export function regalo(c, x, y, w, h, { color = "#ff5c5c", cinta = "#ffc93c", ang = 0, abierta = 0, brillo = 0, etiqueta = false, t = 0 } = {}) {
  if (w < 4 || h < 4) return;
  const grosor = Math.max(4, Math.min(8, Math.min(w, h) * 0.045));
  const sombraEn = Math.max(6, Math.min(18, Math.min(w, h) * 0.14));

  c.save();
  c.translate(x, y - h / 2);
  c.rotate(ang);

  if (abierta > 0.01) {
    // Caja de cartón marrón abierta y vacía
    const u = p.limita(abierta);
    const fl = h * 0.34;
    // solapas traseras
    e.pieza(c, (g) => p.poligono(g, [[-w * 0.48, -h / 2], [w * 0.48, -h / 2], [w * 0.44, -h / 2 - fl * u], [-w * 0.44, -h / 2 - fl * u]]), "#996839", { grosor, plano: true });
    // interior oscuro hueco
    e.pieza(c, (g) => p.rectRedondo(g, -w * 0.48, -h / 2, w * 0.96, h * 0.36, 6), "#5b391d", { plano: true, sinBorde: true });
    // cuerpo frontal de cartón
    e.pieza(c, (g) => p.rectRedondo(g, -w / 2, -h / 2 + h * 0.06, w, h * 0.94, 8), "#c9945d", { grosor, sombraEn });
    // franja vertical de cinta de embalar y etiqueta de envío
    c.fillStyle = "rgba(235,210,165,0.72)";
    c.fillRect(-w * 0.09, -h / 2 + h * 0.06, w * 0.18, h * 0.94);
    c.fillStyle = "#f4efe6";
    p.rectRedondo(c, w * 0.16, h * 0.06, w * 0.24, h * 0.24, 4);
    c.fill();
    c.fillStyle = "#2b2f4a";
    for (let i = 0; i < 4; i++) c.fillRect(w * 0.19, h * (0.1 + i * 0.045), w * 0.18, 3);
    // solapas laterales cayendo hacia fuera
    const angL = -0.35 - u * 1.4;
    const angR = 0.35 + u * 1.4;
    for (const [sx, a] of [[-1, angL], [1, angR]]) {
      c.save();
      c.translate(sx * w * 0.5, -h / 2 + h * 0.06);
      c.rotate(a);
      e.pieza(c, (g) => p.poligono(g, [[0, 0], [sx * w * 0.38, -h * 0.04], [sx * w * 0.34, h * 0.2], [0, h * 0.22]]), "#d9a772", { grosor: Math.max(3, grosor * 0.85), plano: true });
      c.restore();
    }
    // solapa delantera abatida hacia abajo
    e.pieza(c, (g) => p.poligono(g, [[-w * 0.5, -h / 2 + h * 0.06], [w * 0.5, -h / 2 + h * 0.06], [w * 0.56, -h / 2 + h * (0.06 + 0.32 * u)], [-w * 0.56, -h / 2 + h * (0.06 + 0.32 * u)]]), "#b8824c", { grosor: Math.max(3, grosor * 0.85), plano: true });
  } else {
    // Caja envuelta de Navidad con tapa y lazo
    const bw = w * 0.92, bh = h * 0.8, lidH = h * 0.24, rib = Math.max(10, Math.min(w, h) * 0.18);
    // cuerpo
    e.pieza(c, (g) => p.rectRedondo(g, -bw / 2, -h / 2 + lidH * 0.72, bw, bh, Math.min(14, w * 0.08)), color, { grosor, sombraEn });
    // cinta vertical y horizontal en el cuerpo
    c.save();
    p.rectRedondo(c, -bw / 2, -h / 2 + lidH * 0.72, bw, bh, Math.min(14, w * 0.08));
    c.clip();
    c.fillStyle = cinta;
    c.fillRect(-rib / 2, -h / 2, rib, h);
    c.fillRect(-bw / 2, h * 0.04 - rib / 2, bw, rib * 0.88);
    c.fillStyle = "rgba(255,255,255,0.34)";
    c.fillRect(-rib * 0.2, -h / 2, rib * 0.28, h);
    // sombra bajo la tapa
    c.fillStyle = "rgba(31,27,61,0.2)";
    c.fillRect(-bw / 2, -h / 2 + lidH * 0.95, bw, Math.max(6, h * 0.06));
    c.restore();
    // tapa ligeramente más ancha
    e.pieza(c, (g) => p.rectRedondo(g, -w / 2, -h / 2, w, lidH, Math.min(12, lidH * 0.35)), color, { grosor, sombraEn: Math.max(4, lidH * 0.22) });
    c.save();
    p.rectRedondo(c, -w / 2, -h / 2, w, lidH, Math.min(12, lidH * 0.35));
    c.clip();
    c.fillStyle = cinta;
    c.fillRect(-rib * 0.54, -h / 2, rib * 1.08, lidH);
    c.fillStyle = "rgba(255,255,255,0.4)";
    c.fillRect(-rib * 0.24, -h / 2, rib * 0.32, lidH);
    c.restore();
    // lazo de dos bucles arriba
    const ly = -h / 2;
    const lr = Math.max(12, w * 0.22), lh = Math.max(10, Math.min(w, h) * 0.22);
    for (const s of [-1, 1]) {
      e.pieza(c, (g) => {
        g.beginPath();
        g.moveTo(0, ly - 4);
        g.bezierCurveTo(s * lr * 0.6, ly - lh * 1.35, s * lr * 1.5, ly - lh * 0.9, s * lr * 1.15, ly - 4);
        g.quadraticCurveTo(s * lr * 0.65, ly + 4, 0, ly - 2);
        g.closePath();
      }, cinta, { grosor: Math.max(3, grosor * 0.85), sombraEn: 6 });
      c.fillStyle = p.oscurece(cinta, 0.28);
      p.ovalo(c, s * lr * 0.62, ly - lh * 0.36, lr * 0.24, lh * 0.16, -s * 0.35);
      c.fill();
    }
    e.pieza(c, (g) => p.rectRedondo(g, -rib * 0.52, ly - lh * 0.38, rib * 1.04, lh * 0.44, rib * 0.3), cinta, { grosor: Math.max(3, grosor * 0.85), plano: true });
    // etiqueta pequeña opcional
    if (etiqueta) {
      c.save();
      c.translate(w * 0.22, -h / 2 + lidH * 0.72);
      c.rotate(0.26);
      e.pieza(c, (g) => p.rectRedondo(g, -2, 0, w * 0.22, w * 0.14, 5), "#fff8e8", { grosor: 3, plano: true });
      c.fillStyle = "#e04848";
      p.circulo(c, w * 0.05, w * 0.07, Math.max(3, w * 0.02));
      c.fill();
      c.restore();
    }
    // destellos animados
    if (brillo > 0.05) {
      const k = 0.7 + 0.3 * Math.sin(t * 7 + x);
      destello(c, -w * 0.48, -h * 0.48, Math.max(12, w * 0.15) * brillo * k, "#fff8b8", t * 0.8);
      destello(c, w * 0.44, -h * 0.2, Math.max(9, w * 0.11) * brillo, "#ffffff", -t * 0.7);
    }
  }
  c.restore();
}

// rolloPapel(c, x, y, w, opts): rollo gigante de papel de regalo apoyado en el suelo en (x, y) (centro base).
// desenrolla: 0..1 despliega la tira brillante hacia dir (1 derecha, -1 izquierda).
export function rolloPapel(c, x, y, w, { desenrolla = 0, color = "#e04848", patron = "#ffd84d", dir = 1 } = {}) {
  const r = w * 0.2;
  const cy = y - r;
  const hw = w * 0.5;
  const grosor = Math.max(5, w * 0.022);

  c.save();
  // hoja desenrollada sobre el suelo
  if (desenrolla > 0.02) {
    const largo = w * 1.35 * p.limita(desenrolla);
    const sx = dir > 0 ? x : x - largo;
    const sheetY = y - 14;
    e.pieza(c, (g) => {
      g.beginPath();
      if (dir > 0) {
        g.moveTo(x - hw * 0.4, sheetY);
        g.lineTo(x + largo, sheetY - 4);
        g.quadraticCurveTo(x + largo + 28, sheetY - 38, x + largo + 4, sheetY - 48);
        g.lineTo(x + largo - 16, sheetY - 42);
        g.lineTo(x - hw * 0.4, sheetY - 38);
      } else {
        g.moveTo(x + hw * 0.4, sheetY);
        g.lineTo(sx, sheetY - 4);
        g.quadraticCurveTo(sx - 28, sheetY - 38, sx - 4, sheetY - 48);
        g.lineTo(sx + 16, sheetY - 42);
        g.lineTo(x + hw * 0.4, sheetY - 38);
      }
      g.closePath();
    }, color, { grosor: grosor * 0.85, plano: true });
    c.save();
    p.rectRedondo(c, dir > 0 ? x - hw * 0.3 : sx, sheetY - 42, largo + hw * 0.3, 42, 6);
    c.clip();
    c.fillStyle = patron;
    for (let i = 0; i < 8; i++) {
      const stx = (dir > 0 ? x : sx) + i * (w * 0.22);
      p.estrella(c, stx, sheetY - 21, 5, 11, 5);
      c.fill();
    }
    c.restore();
  }

  // cuerpo cilíndrico del rollo
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(x - hw, cy - r);
    g.lineTo(x + hw, cy - r);
    g.ellipse(x + hw, cy, r * 0.45, r, 0, -Math.PI / 2, Math.PI / 2);
    g.lineTo(x - hw, cy + r);
    g.ellipse(x - hw, cy, r * 0.45, r, 0, Math.PI / 2, -Math.PI / 2);
    g.closePath();
  }, color, { grosor, sombraEn: Math.max(10, r * 0.28) });

  // estrellas doradas y brillo especular en el cilindro
  c.save();
  p.rectRedondo(c, x - hw, cy - r, w, r * 2, 12);
  c.clip();
  c.fillStyle = patron;
  for (let i = 0; i < 5; i++) {
    const sx = x - hw + w * (0.16 + i * 0.18);
    p.estrella(c, sx, cy + (i % 2 ? -r * 0.32 : r * 0.28), 5, r * 0.24, r * 0.11);
    c.fill();
  }
  c.fillStyle = "rgba(255,255,255,0.34)";
  c.fillRect(x - hw, cy - r * 0.72, w, r * 0.24);
  c.restore();

  // cara circular lateral mostrando el tubo de cartón interior
  const endX = dir > 0 ? x - hw : x + hw;
  e.pieza(c, (g) => p.ovalo(g, endX, cy, r * 0.44, r), "#f6e7c9", { grosor, plano: true });
  c.strokeStyle = p.oscurece(color, 0.22);
  c.lineWidth = Math.max(3, r * 0.08);
  p.ovalo(c, endX, cy, r * 0.33, r * 0.76);
  c.stroke();
  e.pieza(c, (g) => p.ovalo(g, endX, cy, r * 0.21, r * 0.48), "#704623", { grosor: Math.max(3, grosor * 0.6), plano: true });
  c.restore();
}

// dispensadorCinta(c, x, y, w, opts): dispensador azul con rollo de cinta y sierra metálica centrado en (x, y).
export function dispensadorCinta(c, x, y, w, { ang = 0 } = {}) {
  const h = w * 0.56;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  // rollo de cinta interior
  e.pieza(c, (g) => p.circulo(g, -w * 0.14, -h * 0.22, w * 0.25), "#e6effa", { grosor: 6, plano: true });
  e.pieza(c, (g) => p.circulo(g, -w * 0.14, -h * 0.22, w * 0.12), "#f4ede0", { grosor: 5, plano: true });
  // cuerpo curvo azul
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-w * 0.48, h * 0.35);
    g.quadraticCurveTo(-w * 0.5, -h * 0.18, -w * 0.18, -h * 0.22);
    g.quadraticCurveTo(w * 0.06, -h * 0.2, w * 0.12, h * 0.04);
    g.lineTo(w * 0.44, h * 0.04);
    g.quadraticCurveTo(w * 0.52, h * 0.14, w * 0.48, h * 0.38);
    g.closePath();
  }, "#3aa0ff", { grosor: 7, sombraEn: 12 });
  // dientes metálicos
  e.pieza(c, (g) => p.poligono(g, [[w * 0.41, -h * 0.02], [w * 0.5, -h * 0.02], [w * 0.5, h * 0.14], [w * 0.41, h * 0.12]]), "metal", { grosor: 4, plano: true });
  c.restore();
}

// cintaTira(c, puntos, opts): tira translúcida plateada de cinta adhesiva que sigue una curva suave.
export function cintaTira(c, puntos, { ancho = 26, opacidad = 0.88 } = {}) {
  if (!puntos || puntos.length < 2) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.lineCap = "butt";
  c.lineJoin = "round";
  p.linea(c, puntos, true);
  c.lineWidth = ancho + 6;
  c.strokeStyle = "rgba(31,27,61,0.52)";
  c.stroke();
  p.linea(c, puntos, true);
  c.lineWidth = ancho;
  c.strokeStyle = "rgba(220,238,255,0.86)";
  c.stroke();
  p.linea(c, puntos, true);
  c.lineWidth = Math.max(3, ancho * 0.3);
  c.strokeStyle = "rgba(255,255,255,0.88)";
  c.stroke();
  c.restore();
}

// ============================================================================
// RENO ICONO (para el móvil y la pizarra)
// ============================================================================
// renoIcono(c, x, y, r, opts): cabeza de reno reconocible con cuernos y nariz roja centrada en (x, y).
export function renoIcono(c, x, y, r, { color = "#9c5c34", nariz = "#ff3b4e", alerta = false } = {}) {
  const g = Math.max(3, r * 0.09);
  c.save();
  c.translate(x, y);
  // astas / cuernos ramificados
  c.strokeStyle = "#5a321a";
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const s of [-1, 1]) {
    c.lineWidth = Math.max(5, r * 0.16);
    c.beginPath();
    c.moveTo(s * r * 0.36, -r * 0.56);
    c.quadraticCurveTo(s * r * 0.82, -r * 1.15, s * r * 0.96, -r * 1.48);
    c.moveTo(s * r * 0.66, -r * 0.98);
    c.lineTo(s * r * 0.42, -r * 1.38);
    c.moveTo(s * r * 0.8, -r * 1.2);
    c.lineTo(s * r * 1.16, -r * 1.12);
    c.stroke();
  }
  // orejas
  for (const s of [-1, 1]) {
    e.pieza(c, (q) => p.ovalo(q, s * r * 0.78, -r * 0.25, r * 0.36, r * 0.2, s * 0.42), color, { grosor: g, plano: true });
  }
  // cara
  e.pieza(c, (q) => p.ovalo(q, 0, r * 0.05, r * 0.66, r * 0.72), color, { grosor: g, sombraEn: Math.max(4, r * 0.12) });
  // hocico claro
  p.ovalo(c, 0, r * 0.34, r * 0.44, r * 0.3);
  c.fillStyle = "#e8c4a0";
  c.fill();
  // ojos
  for (const s of [-1, 1]) {
    p.circulo(c, s * r * 0.24, -r * 0.06, Math.max(3, r * 0.11));
    c.fillStyle = e.color.contorno;
    c.fill();
    if (alerta) {
      c.strokeStyle = e.color.contorno;
      c.lineWidth = Math.max(3, r * 0.09);
      c.beginPath();
      c.moveTo(s * r * 0.42, -r * 0.28);
      c.lineTo(s * r * 0.09, -r * 0.18);
      c.stroke();
    }
  }
  // nariz roja brillante
  e.pieza(c, (q) => p.circulo(q, 0, r * 0.32, Math.max(5, r * 0.24)), nariz, { grosor: g * 0.85, plano: true });
  p.circulo(c, -r * 0.08, r * 0.24, Math.max(2, r * 0.07));
  c.fillStyle = "rgba(255,255,255,0.88)";
  c.fill();
  c.restore();
}

// ============================================================================
// PIZARRA DE INVESTIGACIÓN (escena 2)
// ============================================================================
function polaroidMini(c, x, y, w, h, ang, dibuja) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (g) => p.rectRedondo(g, -w / 2, -h / 2, w, h, 8), "#ffffff", { grosor: 6, plano: true });
  const pad = w * 0.08, ih = h - pad * 2.9;
  c.save();
  p.rectRedondo(c, -w / 2 + pad, -h / 2 + pad, w - pad * 2, ih, 4);
  c.clip();
  dibuja(c, -w / 2 + pad, -h / 2 + pad, w - pad * 2, ih);
  c.restore();
  // chincheta roja arriba
  e.pieza(c, (g) => p.circulo(g, 0, -h / 2 + pad * 0.6, 13), "#ff3b4e", { grosor: 4, plano: true });
  p.circulo(c, -4, -h / 2 + pad * 0.6 - 4, 4);
  c.fillStyle = "rgba(255,255,255,0.8)";
  c.fill();
  c.restore();
}

// pizarra(c, x, y, w, h, opts): pizarra enrollable de corcho con polaroids del Polo Norte, Toby en el centro, hilos rojos y sello SECRET.
// (x, y) = centro del tablero desplegado. baja: 0.1..1 despliega hacia abajo desde la barra superior.
// hilos: 0..1 dibuja las líneas rojas. sello: 0..1 estampa "SECRET". foco: 0..1 ilumina la foto del taller.
export function pizarra(c, x, y, w, h, { baja = 1, hilos = 0, sello = 0, foco = 0, t = 0 } = {}) {
  const top = y - h / 2;
  const bh = Math.max(40, h * p.limita(baja, 0.08, 1));
  const left = x - w / 2;

  c.save();
  // barra superior fija de madera (siempre visible)
  e.pieza(c, (g) => p.rectRedondo(g, left - 34, top - 28, w + 68, 44, 18), "#6e422e", { grosor: 8, sombraEn: 10 });

  // cordel y tirador abajo
  const by = top + bh;
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(x, by + 16);
  c.lineTo(x, by + 76);
  c.stroke();
  e.pieza(c, (g) => p.circulo(g, x, by + 84, 18), "#ffc93c", { grosor: 6, plano: true });

  // recorte vertical del tablero al desenrollarse
  c.save();
  p.rectRedondo(c, left - 20, top, w + 40, bh + 22, 16);
  c.clip();

  // marco de madera y corcho
  e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 20), "#8a5a44", { grosor: 9, sombraEn: 14 });
  e.pieza(c, (g) => p.rectRedondo(g, left + 26, top + 26, w - 52, h - 52, 12), "#d4a06d", { grosor: 6, plano: true });
  const rc = p.azar("corcho");
  c.fillStyle = "rgba(122,74,53,0.18)";
  for (let i = 0; i < 60; i++) {
    p.circulo(c, left + 36 + rc() * (w - 72), top + 36 + rc() * (h - 72), rc.entre(2.5, 6.5));
    c.fill();
  }

  // posiciones de fotos
  const cx = x, cy = y + h * 0.02;
  const pts = [
    [x - w * 0.3, y - h * 0.25, -0.14], // reno
    [x + w * 0.3, y - h * 0.24, 0.12],  // taller
    [x - w * 0.29, y + h * 0.27, 0.1],  // gorro
    [x + w * 0.29, y + h * 0.27, -0.11],// trineo
  ];

  // Polaroid 1: Reno
  polaroidMini(c, pts[0][0], pts[0][1], w * 0.26, h * 0.28, pts[0][2], (g, ix, iy, iw, ih) => {
    g.fillStyle = "#5cc3ff";
    g.fillRect(ix, iy, iw, ih);
    renoIcono(g, ix + iw / 2, iy + ih * 0.64, iw * 0.28, { alerta: true });
  });

  // Polaroid 2: Taller nevado (brilla con foco)
  if (foco > 0.05) {
    c.save();
    c.fillStyle = p.alfa("#ffe05c", 0.55 * foco * (0.85 + 0.15 * Math.sin(t * 10)));
    p.circulo(c, pts[1][0], pts[1][1], w * 0.22);
    c.fill();
    c.restore();
  }
  polaroidMini(c, pts[1][0], pts[1][1], w * 0.26, h * 0.28, pts[1][2], (g, ix, iy, iw, ih) => {
    g.fillStyle = "#263163";
    g.fillRect(ix, iy, iw, ih);
    g.fillStyle = "#e8f2ff";
    g.fillRect(ix, iy + ih * 0.72, iw, ih * 0.3);
    p.poligono(g, [[ix + iw * 0.12, iy + ih * 0.45], [ix + iw * 0.5, iy + ih * 0.15], [ix + iw * 0.88, iy + ih * 0.45]]);
    g.fillStyle = "#c24444";
    g.fill();
    g.fillStyle = "#9c6443";
    g.fillRect(ix + iw * 0.2, iy + ih * 0.45, iw * 0.6, ih * 0.34);
    g.fillStyle = "#ffe066";
    g.fillRect(ix + iw * 0.3, iy + ih * 0.54, iw * 0.15, ih * 0.14);
    g.fillRect(ix + iw * 0.55, iy + ih * 0.54, iw * 0.15, ih * 0.14);
  });

  // Polaroid 3: Gorro verde
  polaroidMini(c, pts[2][0], pts[2][1], w * 0.26, h * 0.28, pts[2][2], (g, ix, iy, iw, ih) => {
    g.fillStyle = "#c5f5df";
    g.fillRect(ix, iy, iw, ih);
    gorroElfo(g, ix + iw / 2, iy + ih * 0.84, iw * 0.72, { dobla: 0.4 });
  });

  // Polaroid 4: Trineo nocturno
  polaroidMini(c, pts[3][0], pts[3][1], w * 0.26, h * 0.28, pts[3][2], (g, ix, iy, iw, ih) => {
    g.fillStyle = "#1d1b4b";
    g.fillRect(ix, iy, iw, ih);
    p.circulo(g, ix + iw * 0.75, iy + ih * 0.26, iw * 0.14);
    g.fillStyle = "#fff1b8";
    g.fill();
    trineoMini(g, ix + iw * 0.45, iy + ih * 0.78, iw * 0.62);
  });

  // Foto central: Toby con gafas de sol
  polaroidMini(c, cx, cy, w * 0.32, h * 0.36, -0.04, (g, ix, iy, iw, ih) => {
    g.fillStyle = "#ffeed6";
    g.fillRect(ix, iy, iw, ih);
    // hombros jersey rojo
    p.ovalo(g, ix + iw / 2, iy + ih * 1.02, iw * 0.46, ih * 0.38);
    g.fillStyle = "#e04848";
    g.fill();
    // cabeza
    p.circulo(g, ix + iw / 2, iy + ih * 0.48, iw * 0.29);
    g.fillStyle = "#b87c54";
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = e.color.contorno;
    g.stroke();
    // pelo en punta
    p.poligono(g, [[ix + iw * 0.22, iy + ih * 0.38], [ix + iw * 0.35, iy + ih * 0.15], [ix + iw * 0.52, iy + ih * 0.22], [ix + iw * 0.68, iy + ih * 0.14], [ix + iw * 0.78, iy + ih * 0.38]]);
    g.fillStyle = "#2c2029";
    g.fill();
    // gafas negras
    g.fillStyle = "#1f1b3d";
    p.rectRedondo(g, ix + iw * 0.25, iy + ih * 0.41, iw * 0.22, ih * 0.13, 6);
    g.fill();
    p.rectRedondo(g, ix + iw * 0.53, iy + ih * 0.41, iw * 0.22, ih * 0.13, 6);
    g.fill();
    g.fillRect(ix + iw * 0.45, iy + ih * 0.44, iw * 0.1, 5);
  });

  // Hilos rojos progresivos
  if (hilos > 0.01) {
    c.save();
    c.strokeStyle = "#ff3b4e";
    c.lineWidth = 7;
    c.lineCap = "round";
    for (let i = 0; i < pts.length; i++) {
      const k = p.limita(hilos * 1.35 - i * 0.12);
      if (k <= 0.01) continue;
      const sx = cx, sy = cy - h * 0.155;
      const tx = pts[i][0], ty = pts[i][1] - h * 0.115;
      const mx = (sx + tx) / 2, my = (sy + ty) / 2 + 24;
      c.beginPath();
      c.moveTo(sx, sy);
      const ex = p.mezcla(sx, tx, k), ey = p.mezcla(sy, ty, k);
      c.quadraticCurveTo(p.mezcla(sx, mx, k), p.mezcla(sy, my, k), ex, ey);
      c.stroke();
    }
    c.restore();
  }

  // Sello rojo "SECRET"
  if (sello > 0.01) {
    const sc = p.rebota(p.limita(sello));
    c.save();
    c.translate(x + w * 0.02, y - h * 0.03);
    c.rotate(-0.18);
    c.scale(sc, sc);
    c.font = e.letra("fuerte", Math.round(w * 0.145));
    const sw = c.measureText("SECRET").width + 58, sh = w * 0.2;
    c.fillStyle = "rgba(255,250,240,0.92)";
    p.rectRedondo(c, -sw / 2, -sh / 2, sw, sh, 18);
    c.fill();
    c.lineWidth = 12;
    c.strokeStyle = "#ff3b4e";
    p.rectRedondo(c, -sw / 2, -sh / 2, sw, sh, 18);
    c.stroke();
    c.fillStyle = "#ff3b4e";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("SECRET", 0, 5);
    c.restore();
  }

  // marco inferior del rollo al desenrollar
  e.pieza(c, (g) => p.rectRedondo(g, left - 20, by - 12, w + 40, 28, 12), "#6e422e", { grosor: 7, plano: true });
  c.restore();
  c.restore();
}

function trineoMini(c, x, y, w) {
  c.fillStyle = "#c3cbdc";
  c.fillRect(x - w * 0.45, y - 4, w * 0.9, 6);
  c.fillStyle = "#e04848";
  p.poligono(c, [[x - w * 0.42, y - 8], [x - w * 0.42, y - w * 0.34], [x + w * 0.15, y - w * 0.24], [x + w * 0.42, y - w * 0.36], [x + w * 0.34, y - 8]]);
  c.fill();
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 4;
  c.stroke();
}

// ============================================================================
// CALENDARIO DE PARED (escena 3)
// ============================================================================
// calendario(c, x, y, w, h, opts): calendario gigante "DEC" centrado en (x, y).
// pasaHoja: 0..1 voltea la hoja "NOV" hacia arriba revelando "DEC".
// circulo: 0..1 traza el círculo rojo a mano alrededor del día 24.
export function calendario(c, x, y, w, h, { pasaHoja = 1, circulo = 0, t = 0 } = {}) {
  const left = x - w / 2, top = y - h / 2;
  const headH = h * 0.24;

  c.save();
  // clavo y cordel superior
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(x - w * 0.2, top);
  c.lineTo(x, top - 62);
  c.lineTo(x + w * 0.2, top);
  c.stroke();
  e.pieza(c, (g) => p.circulo(g, x, top - 62, 16), "metal", { grosor: 6, plano: true });

  // grosor del bloque de hojas detrás
  e.pieza(c, (g) => p.rectRedondo(g, left + 6, top + 16, w, h, 26), "#d6ddeb", { grosor: 8, plano: true });
  // página blanca principal (DEC)
  e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 26), "#ffffff", { grosor: 9, sombraEn: 12 });
  // cabecera roja DEC
  c.save();
  p.rectRedondo(c, left, top, w, h, 26);
  c.clip();
  c.fillStyle = "#e04848";
  c.fillRect(left, top, w, headH);
  c.fillStyle = "#f2a516";
  c.fillRect(left, top + headH - 10, w, 10);
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", Math.round(h * 0.14));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("DEC", x, top + headH * 0.56);

  // días de la semana
  const dias = ["S", "M", "T", "W", "T", "F", "S"];
  const gx = left + w * 0.06, gy = top + headH + h * 0.085;
  const cw = (w * 0.88) / 7, rh = (h * 0.62) / 5;
  c.font = e.letra("media", Math.round(w * 0.044));
  c.fillStyle = "#7a84a3";
  for (let i = 0; i < 7; i++) c.fillText(dias[i], gx + cw * (i + 0.5), gy - h * 0.036);

  // cuadrícula de 31 días (el 24 queda en fila 3, columna 2 — bien centrado y visible)
  let cx24 = x, cy24 = y;
  for (let d = 1; d <= 31; d++) {
    const col = (d - 1) % 7, row = Math.floor((d - 1) / 7);
    const dx = gx + cw * (col + 0.5), dy = gy + rh * (row + 0.5);
    if (d === 24) {
      cx24 = dx;
      cy24 = dy;
      c.fillStyle = "#ffe5e5";
      p.rectRedondo(c, dx - cw * 0.45, dy - rh * 0.44, cw * 0.9, rh * 0.88, 12);
      c.fill();
      c.fillStyle = "#e04848";
      c.font = e.letra("fuerte", Math.round(w * 0.068));
    } else {
      c.fillStyle = col === 0 || col === 6 ? "#e04848" : "#2b2f4a";
      c.font = e.letra("media", Math.round(w * 0.056));
    }
    c.fillText(String(d), dx, dy + 2);
  }
  c.restore();

  // hoja anterior ("NOV") que se levanta al pasarla
  if (pasaHoja < 0.98) {
    const u = p.suaviza(p.limita(pasaHoja));
    c.save();
    c.translate(0, top);
    c.scale(1, Math.max(0.02, 1 - u * 1.05));
    c.translate(0, -top);
    e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 26), "#f7f3eb", { grosor: 8, plano: true });
    c.fillStyle = "#4b7bec";
    c.fillRect(left + 4, top + 4, w - 8, headH - 4);
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", Math.round(h * 0.13));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("NOV", x, top + headH * 0.56);
    c.fillStyle = "#8a92b0";
    c.font = e.letra("media", Math.round(w * 0.056));
    c.fillText("30", x, top + h * 0.6);
    c.restore();
  }

  // anillas metálicas en espiral arriba
  for (let i = 0; i < 8; i++) {
    const rx = left + w * (0.12 + i * 0.108);
    c.fillStyle = "#2b2f4a";
    p.circulo(c, rx, top + 28, 9);
    c.fill();
    e.pieza(c, (g) => p.rectRedondo(g, rx - 8, top - 28, 16, 62, 8), "metal", { grosor: 5, plano: true });
  }

  // círculo rojo trazado en vivo alrededor del 24
  if (circulo > 0.01) {
    const u = p.limita(circulo);
    const rr = Math.max(cw, rh) * 0.63;
    const pts = Math.max(2, Math.floor(38 * u));
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = -1.2 + (i / 36) * Math.PI * 2.15;
      const wobb = 1 + 0.05 * Math.sin(i * 1.6) + 0.025 * Math.sin(t * 6 + i);
      const px = cx24 + Math.cos(a) * rr * 1.06 * wobb;
      const py = cy24 + Math.sin(a) * rr * 0.9 * wobb;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.strokeStyle = "#ffffff";
    c.lineWidth = 24;
    c.stroke();
    c.strokeStyle = "#ff3b4e";
    c.lineWidth = 14;
    c.stroke();
    c.restore();
  }
  c.restore();
}

// ============================================================================
// LUPA GIGANTE (escena 8)
// ============================================================================
// lupa(c, x, y, r, opts): lupa centrada en la lente (x, y) de radio r.
// dentro(c): función opcional que se dibuja ampliada (zoom) dentro del cristal.
export function lupa(c, x, y, r, { ang = 0.72, dentro = null, zoom = 1.6, opacidad = 1 } = {}) {
  if (opacidad <= 0.01 || r < 4) return;
  c.save();
  c.globalAlpha *= opacidad;

  // mango girado desde la lente
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (g) => p.rectRedondo(g, r - 6, -24, 58, 48, 10), "metal", { grosor: 7, plano: true });
  e.pieza(c, (g) => p.rectRedondo(g, r + 42, -32, r * 1.48, 64, 30), "#7a4a35", { grosor: 8, sombraEn: 12 });
  c.fillStyle = "rgba(255,255,255,0.22)";
  p.rectRedondo(c, r + 62, -18, r * 1.24, 16, 8);
  c.fill();
  c.restore();

  // cristal y contenido ampliado
  c.save();
  p.circulo(c, x, y, r - 10);
  c.fillStyle = "#dcf3ff";
  c.fill();
  c.clip();
  if (dentro) {
    c.save();
    c.translate(x, y);
    c.scale(zoom, zoom);
    c.translate(-x, -y);
    dentro(c);
    c.restore();
  }
  // tinte cristalino y reflejo curvo
  c.fillStyle = "rgba(180,232,255,0.22)";
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.strokeStyle = "rgba(255,255,255,0.82)";
  c.lineWidth = Math.max(10, r * 0.11);
  c.lineCap = "round";
  c.beginPath();
  c.arc(x, y, r * 0.72, -2.55, -1.65);
  c.stroke();
  c.beginPath();
  c.arc(x, y, r * 0.72, -1.35, -1.2);
  c.stroke();
  c.restore();

  // aro metálico exterior
  c.save();
  p.circulo(c, x, y, r);
  c.lineWidth = 34;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.lineWidth = 20;
  c.strokeStyle = "#c3cbdc";
  c.stroke();
  c.lineWidth = 6;
  c.strokeStyle = "#eef4ff";
  c.beginPath();
  c.arc(x, y, r + 3, -2.6, -1.1);
  c.stroke();
  c.restore();
  c.restore();
}

// ============================================================================
// BAÚL SECRETO Y CUADERNO DORADO (escena 10)
// ============================================================================
// baul(c, x, y, w, opts): baúl antiguo apoyado en el suelo en (x, y) (centro base).
// abre: 0..1 levanta la tapa hacia atrás; luz: 0..1 emite un haz dorado hacia arriba.
export function baul(c, x, y, w, { abre = 0, luz = 0, t = 0 } = {}) {
  const h = w * 0.48, lidH = w * 0.23;
  const left = x - w / 2, top = y - h;

  c.save();
  // haz de luz dorado saliendo del baúl abierto
  if (luz > 0.02) {
    const gr = c.createLinearGradient(x, top, x, top - h * 2.3);
    gr.addColorStop(0, p.alfa("#ffe066", 0.85 * luz));
    gr.addColorStop(0.55, p.alfa("#ffc93c", 0.35 * luz));
    gr.addColorStop(1, p.alfa("#ffc93c", 0));
    c.fillStyle = gr;
    p.poligono(c, [[left + 20, top + 12], [x - w * 0.72, top - h * 2.3], [x + w * 0.72, top - h * 2.3], [left + w - 20, top + 12]]);
    c.fill();
  }

  // tapa trasera abierta
  if (abre > 0.05) {
    const u = p.limita(abre);
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(left + 12, top);
      g.lineTo(left - 24 * u, top - lidH * (0.6 + 0.9 * u));
      g.quadraticCurveTo(x, top - lidH * (1.2 + 1.05 * u), left + w + 24 * u, top - lidH * (0.6 + 0.9 * u));
      g.lineTo(left + w - 12, top);
      g.closePath();
    }, "#593322", { grosor: 8, plano: true });
    // interior hueco oscuro
    c.fillStyle = "#2b1710";
    p.rectRedondo(c, left + 16, top - 14, w - 32, 34, 8);
    c.fill();
  }

  // cuerpo del baúl
  e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 18), "#7a4a35", { grosor: 9, sombraEn: 14 });
  // tablas horizontales
  c.strokeStyle = "rgba(31,27,61,0.34)";
  c.lineWidth = 5;
  for (let i = 1; i <= 2; i++) {
    c.beginPath();
    c.moveTo(left + 10, top + (h * i) / 3);
    c.lineTo(left + w - 10, top + (h * i) / 3);
    c.stroke();
  }
  // correas doradas con remaches
  for (const sx of [0.16, 0.84]) {
    e.pieza(c, (g) => p.rectRedondo(g, left + w * sx - 20, top, 40, h, 6), "#ffc93c", { grosor: 6, plano: true });
    for (let i = 0; i < 3; i++) {
      p.circulo(c, left + w * sx, top + h * (0.2 + i * 0.3), 6);
      c.fillStyle = "#8a5a44";
      c.fill();
    }
  }
  // cerradura dorada central
  e.pieza(c, (g) => p.rectRedondo(g, x - 34, top + 6, 68, 72, 14), "#ffc93c", { grosor: 6, sombraEn: 8 });
  c.fillStyle = e.color.contorno;
  p.circulo(c, x, top + 34, 10);
  c.fill();
  p.poligono(c, [[x - 6, top + 38], [x + 6, top + 38], [x + 10, top + 62], [x - 10, top + 62]]);
  c.fill();

  // tapa cerrada sobre el cuerpo
  if (abre <= 0.05) {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(left - 8, top + 10);
      g.lineTo(left - 8, top - lidH * 0.4);
      g.quadraticCurveTo(x, top - lidH * 1.18, left + w + 8, top - lidH * 0.4);
      g.lineTo(left + w + 8, top + 10);
      g.closePath();
    }, "#8a543d", { grosor: 9, sombraEn: 12 });
    for (const sx of [0.16, 0.84]) {
      e.pieza(c, (g) => p.rectRedondo(g, left + w * sx - 20, top - lidH * 0.72, 40, lidH * 0.72 + 12, 6), "#ffc93c", { grosor: 6, plano: true });
    }
  } else {
    destello(c, x - w * 0.25, top - 65 - 12 * Math.sin(t * 5), 24 * luz, "#fff8b8", t);
    destello(c, x + w * 0.28, top - 95 - 16 * Math.cos(t * 4), 18 * luz, "#ffffff", -t);
  }
  c.restore();
}

// cuadernoDorado(c, x, y, w, h, opts): cuaderno dorado gigante centrado en (x, y).
// abre: 0 = cerrado con relieve y marcapáginas; 1 = abierto con hojas crema brillantes.
export function cuadernoDorado(c, x, y, w, h, { abre = 0, brillo = 0, ang = 0, t = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);

  if (brillo > 0.02) {
    c.fillStyle = p.alfa("#ffe066", 0.36 * brillo);
    p.circulo(c, 0, 0, Math.max(w, h) * 0.88);
    c.fill();
  }

  if (abre < 0.08) {
    // Cerrado
    // páginas crema que asoman por la derecha y abajo
    e.pieza(c, (g) => p.rectRedondo(g, -w / 2 + 18, -h / 2 + 12, w, h, 18), "#fff3d6", { grosor: 7, plano: true });
    // cubierta dorada
    e.pieza(c, (g) => p.rectRedondo(g, -w / 2, -h / 2, w, h, 18), "#ffc93c", { grosor: 9, sombraEn: 16 });
    // lomo izquierdo
    e.pieza(c, (g) => p.rectRedondo(g, -w / 2, -h / 2, w * 0.16, h, 14), "#d99116", { grosor: 7, plano: true });
    // marco interior y sello central
    c.strokeStyle = "#fff1a8";
    c.lineWidth = 7;
    p.rectRedondo(c, -w / 2 + w * 0.24, -h / 2 + 26, w * 0.66, h - 52, 12);
    c.stroke();
    p.estrella(c, w * 0.08, -h * 0.04, 5, w * 0.2, w * 0.09);
    c.fillStyle = "#fff7c9";
    c.fill();
    c.lineWidth = 6;
    c.strokeStyle = "#b8740a";
    c.stroke();
    // cinta roja marcapáginas
    e.pieza(c, (g) => p.poligono(g, [[w * 0.12, h / 2 - 4], [w * 0.24, h / 2 - 4], [w * 0.24, h / 2 + 52], [w * 0.18, h / 2 + 34], [w * 0.12, h / 2 + 52]]), "#ff3b4e", { grosor: 5, plano: true });
    // reflejo diagonal
    c.save();
    p.rectRedondo(c, -w / 2, -h / 2, w, h, 18);
    c.clip();
    const sh = ((t * 0.6) % 1) * w * 2.2 - w;
    c.fillStyle = "rgba(255,255,255,0.45)";
    p.poligono(c, [[sh, -h / 2], [sh + 46, -h / 2], [sh - 44, h / 2], [sh - 90, h / 2]]);
    c.fill();
    c.restore();
  } else {
    // Abierto a dos páginas
    const u = p.limita(abre);
    const pw = w * (0.55 + 0.45 * u);
    e.pieza(c, (g) => p.rectRedondo(g, -pw, -h / 2, pw * 2, h, 20), "#ffc93c", { grosor: 9, sombraEn: 14 });
    e.pieza(c, (g) => p.rectRedondo(g, -pw + 18, -h / 2 + 16, pw - 20, h - 32, 10), "#fff7e2", { grosor: 5, plano: true });
    e.pieza(c, (g) => p.rectRedondo(g, 2, -h / 2 + 16, pw - 20, h - 32, 10), "#fffbf0", { grosor: 5, plano: true });
    c.strokeStyle = "#b8740a";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(0, -h / 2 + 14);
    c.lineTo(0, h / 2 - 14);
    c.stroke();
    // líneas de texto en las páginas abiertas
    c.strokeStyle = "#d9c29c";
    c.lineWidth = 7;
    c.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const ly = -h / 2 + 64 + i * (h - 110) / 5.5;
      c.beginPath();
      c.moveTo(-pw + 42, ly);
      c.lineTo(-28, ly);
      c.stroke();
    }
    c.fillStyle = "#e04848";
    c.font = e.letra("fuerte", Math.round(w * 0.11));
    c.textAlign = "center";
    c.fillText("LIST", pw * 0.5, -h / 2 + 68);
    c.strokeStyle = "#e04848";
    for (let i = 0; i < 4; i++) {
      const ly = -h / 2 + 114 + i * (h - 150) / 4;
      c.beginPath();
      c.moveTo(30, ly);
      c.lineTo(pw - 42, ly);
      c.stroke();
    }
  }
  if (brillo > 0.1) {
    const edgeX = abre < 0.08 ? w * 0.55 : w * (0.55 + 0.45 * p.limita(abre));
    destello(c, -edgeX, -h * 0.45, 34 * brillo, "#fff8b8", t);
    destello(c, edgeX, abre < 0.08 ? -h * 0.3 : -h * 0.44, 24 * brillo, "#ffffff", -t * 1.2);
    destello(c, abre < 0.08 ? w * 0.3 : edgeX * 0.85, h * 0.47, 20 * brillo, "#fff8b8", t * 0.7);
  }
  c.restore();
}

// ============================================================================
// LISTA NEGRA ("NAUGHTY LIST", escenas 11 y 12)
// ============================================================================
// listaNegra(c, x, y, w, h, opts): pergamino enrollable "NAUGHTY LIST" centrado en (x, y).
// despliega: 0..1 desenrolla hacia abajo.
// tacha: 0..1 tacha las líneas de chistes con rojo.
// muestraYou: 0..1 hace estallar "YOU" en letras rojas gigantes arriba del todo.
export function listaNegra(c, x, y, w, h, { despliega = 1, tacha = 0, muestraYou = 0, ang = 0, t = 0 } = {}) {
  const top = -h / 2;
  const bh = Math.max(40, h * p.limita(despliega, 0.08, 1));
  const bot = top + bh;

  c.save();
  c.translate(x, y);
  c.rotate(ang);

  // rodillo superior
  e.pieza(c, (g) => p.rectRedondo(g, -w * 0.56, top - 24, w * 1.12, 34, 14), "#8a5a44", { grosor: 7, plano: true });
  for (const s of [-1, 1]) e.pieza(c, (g) => p.circulo(g, s * w * 0.58, top - 7, 22), "#ffc93c", { grosor: 6, plano: true });

  // papel crema recortado según despliega
  c.save();
  p.rectRedondo(c, -w / 2 - 12, top, w + 24, bh + 18, 14);
  c.clip();

  e.pieza(c, (g) => p.rectRedondo(g, -w / 2, top, w, h, 14), "#fff6e2", { grosor: 9, sombraEn: 12 });
  // marco interior carmesí
  c.strokeStyle = "#e04848";
  c.lineWidth = 7;
  p.rectRedondo(c, -w / 2 + 22, top + 24, w - 44, h - 48, 10);
  c.stroke();

  // título NAUGHTY LIST
  c.fillStyle = "#e04848";
  c.font = e.letra("fuerte", Math.round(w * 0.11));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("NAUGHTY", 0, top + h * 0.115);
  c.fillText("LIST", 0, top + h * 0.21);
  // separador dorado
  c.strokeStyle = "#f2a516";
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(-w * 0.36, top + h * 0.27);
  c.lineTo(w * 0.36, top + h * 0.27);
  c.stroke();

  // FILA #1 destacada ("YOU")
  const ry = top + h * 0.415;
  e.pieza(c, (g) => p.rectRedondo(g, -w * 0.41, ry - h * 0.11, w * 0.82, h * 0.22, 18), muestraYou > 0.1 ? "#ffe0df" : "#f7ebd4", { grosor: 6, plano: true });
  c.fillStyle = "#b87a56";
  c.font = e.letra("fuerte", Math.round(w * 0.08));
  c.textAlign = "left";
  c.fillText("1.", -w * 0.36, ry + 4);
  if (muestraYou > 0.01) {
    const sy = p.rebota(p.limita(muestraYou));
    c.save();
    c.translate(w * 0.06, ry + 4);
    c.scale(sy, sy);
    c.rotate(-0.04 + 0.03 * Math.sin(t * 22) * (1 - p.limita((muestraYou - 0.8) * 5)));
    c.fillStyle = "#ff2b3d";
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 10;
    c.lineJoin = "round";
    c.font = e.letra("fuerte", Math.round(w * 0.23));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.strokeText("YOU", 0, 0);
    c.fillText("YOU", 0, 0);
    c.restore();
  }

  // filas inferiores con chistes / tachados
  for (let i = 0; i < 4; i++) {
    const ly = top + h * (0.61 + i * 0.09);
    c.strokeStyle = "#b8a68a";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-w * 0.34, ly);
    c.lineTo(w * (0.14 + (i % 2) * 0.16), ly);
    c.stroke();
    if (tacha > 0.01) {
      const k = p.limita(tacha * 1.4 - i * 0.12);
      if (k > 0.02) {
        c.strokeStyle = "#ff3b4e";
        c.lineWidth = 11;
        c.beginPath();
        c.moveTo(-w * 0.37, ly + 8);
        c.lineTo(p.mezcla(-w * 0.37, w * 0.32, k), ly - 8);
        c.stroke();
      }
    }
  }
  c.restore();

  // rodillo inferior
  e.pieza(c, (g) => p.rectRedondo(g, -w * 0.56, bot - 12, w * 1.12, 34, 14), "#8a5a44", { grosor: 7, plano: true });
  for (const s of [-1, 1]) e.pieza(c, (g) => p.circulo(g, s * w * 0.58, bot + 5, 22), "#ffc93c", { grosor: 6, plano: true });
  c.restore();
}

// ============================================================================
// ESTANTERÍA ALTA (escena 7)
// ============================================================================
// estanteria(c, x, suelo, w, h, opts): mueble roble de 5 baldas apoyado en (x, suelo).
// cajasBrillo: array de 4 valores (0..1) que iluminan cada caja de la balda superior.
// Devuelve las posiciones [cx, cy] de las 4 cajas de arriba para conectar burbujas/miradas.
export function estanteria(c, x, suelo, w, h, { cajasBrillo = [0, 0, 0, 0], t = 0 } = {}) {
  const left = x - w / 2, top = suelo - h;
  const pad = 26, baldas = 5, paso = (h - 90) / baldas;

  // cuerpo y moldura superior
  e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 14), "#9c6443", { grosor: 9, sombraEn: 14 });
  e.pieza(c, (g) => p.rectRedondo(g, left - 20, top - 16, w + 40, 34, 10), "#7d4e32", { grosor: 8, plano: true });
  // fondo oscuro interior
  c.fillStyle = "#5c3621";
  c.fillRect(left + pad, top + 24, w - pad * 2, h - 62);

  // libros y adornos en las 4 baldas inferiores
  const libroCols = ["#3aa0ff", "#ff5c5c", "#37c98b", "#ffc93c", "#9a6bd6", "#e88c5d"];
  for (let b = 1; b < baldas; b++) {
    const by = top + 24 + b * paso;
    // libros
    const r = p.azar(`est-${b}`);
    let bx = left + pad + 18;
    while (bx < left + w - pad - 56) {
      const lw = r.entre(24, 38), lh = r.entre(paso * 0.48, paso * 0.72);
      e.pieza(c, (g) => p.rectRedondo(g, bx, by + paso - lh - 16, lw, lh, 5), r.uno(libroCols), { grosor: 4, plano: true });
      bx += lw + r.entre(6, 16);
    }
    // tabla de balda
    e.pieza(c, (g) => p.rectRedondo(g, left + 12, by + paso - 18, w - 24, 24, 6), "#b57a54", { grosor: 6, plano: true });
  }

  // primera tabla (bajo la balda superior de las 4 cajas)
  const topShelfY = top + 24 + paso - 18;
  e.pieza(c, (g) => p.rectRedondo(g, left + 12, topShelfY, w - 24, 24, 6), "#b57a54", { grosor: 6, plano: true });

  // 4 cajas de regalo en la balda superior
  const coords = [];
  const slotW = (w - pad * 2 - 20) / 4;
  for (let i = 0; i < 4; i++) {
    const cx = left + pad + 10 + slotW * (i + 0.5);
    const [col, cin] = COLORES_REGALO[i];
    const br = cajasBrillo[i] || 0;
    const bw = slotW * 0.78, bh = paso * (i % 2 ? 0.52 : 0.62);
    if (br > 0.05) {
      c.save();
      c.fillStyle = p.alfa("#ffe05c", 0.5 * br);
      p.circulo(c, cx, topShelfY - bh * 0.55, Math.max(bw, bh) * 0.85 * (0.94 + 0.06 * Math.sin(t * 8 + i)));
      c.fill();
      c.restore();
    }
    regalo(c, cx, topShelfY + 2, bw, bh, { color: col, cinta: cin, brillo: br, t });
    coords.push([cx, topShelfY - bh * 0.55]);
  }
  return coords;
}

// ============================================================================
// TRINEO VOLADOR (escena 13)
// ============================================================================
// trineo(c, x, y, w, opts): trineo rojo y dorado con patines metálicos y saco de regalos.
// (x, y) = centro inferior de los patines.
// sentado(c): función opcional que dibuja a Toby sentado DENTRO del trineo (antes del lateral delantero).
// estela: 0..1 dibuja chispas doradas saliendo por detrás.
export function trineo(c, x, y, w, { ang = 0, estela = 0, saco = true, sentado = null, t = 0 } = {}) {
  const h = w * 0.52;
  c.save();
  c.translate(x, y);
  c.rotate(ang);

  // estela dorada mágica detrás
  if (estela > 0.02) {
    c.save();
    for (let i = 0; i < 6; i++) {
      const k = i / 5;
      const sx = -w * 0.45 - k * w * 0.9 * estela;
      const sy = -h * 0.14 + Math.sin(t * 8 + i * 1.1) * 18;
      c.fillStyle = p.alfa("#ffe066", (1 - k * 0.8) * 0.72 * estela);
      p.circulo(c, sx, sy, (24 - k * 14) * estela);
      c.fill();
      if (i % 2 === 0) destello(c, sx - 12, sy - 16, 22 * (1 - k * 0.5) * estela, "#fff8c4", t + i);
    }
    c.restore();
  }

  // interior trasero del asiento y saco marrón de regalos
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-w * 0.42, -h * 0.25);
    g.quadraticCurveTo(-w * 0.5, -h * 0.95, -w * 0.24, -h * 0.92);
    g.lineTo(w * 0.1, -h * 0.6);
    g.lineTo(w * 0.1, -h * 0.25);
    g.closePath();
  }, "#99212a", { grosor: 8, plano: true });

  if (saco) {
    regalo(c, -w * 0.14, -h * 0.78, w * 0.18, w * 0.16, { color: "#3aa0ff", cinta: "#ffffff", ang: -0.22 });
    regalo(c, -w * 0.02, -h * 0.76, w * 0.16, w * 0.14, { color: "#ffc93c", cinta: "#e04848", ang: 0.25 });
    e.pieza(c, (g) => p.ovalo(g, -w * 0.16, -h * 0.62, w * 0.24, h * 0.28, -0.18), "#a66c3e", { grosor: 8, sombraEn: 12 });
  }

  // personaje sentado dentro (entre el respaldo y el costado frontal)
  if (sentado) sentado(c);

  // soportes y patines metálicos curvos
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 22;
  c.lineCap = "round";
  for (const px of [-w * 0.28, w * 0.22]) {
    c.beginPath();
    c.moveTo(px, -h * 0.24);
    c.lineTo(px + 10, -10);
    c.stroke();
  }
  c.lineWidth = 10;
  c.strokeStyle = "#c3cbdc";
  for (const px of [-w * 0.28, w * 0.22]) {
    c.beginPath();
    c.moveTo(px, -h * 0.24);
    c.lineTo(px + 10, -10);
    c.stroke();
  }
  // patín largo con espiral delantera
  const patin = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.5, -10);
    g.lineTo(w * 0.42, -10);
    g.bezierCurveTo(w * 0.64, -10, w * 0.66, -h * 0.44, w * 0.48, -h * 0.42);
    g.quadraticCurveTo(w * 0.42, -h * 0.42, w * 0.44, -h * 0.34);
  };
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 28;
  c.lineCap = "round";
  patin(c);
  c.stroke();
  c.strokeStyle = "#c3cbdc";
  c.lineWidth = 14;
  patin(c);
  c.stroke();

  // lateral delantero curvo rojo con ribete dorado
  const cuerpo = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.44, -h * 0.22);
    g.lineTo(w * 0.34, -h * 0.22);
    g.bezierCurveTo(w * 0.52, -h * 0.24, w * 0.56, -h * 0.68, w * 0.38, -h * 0.68);
    g.quadraticCurveTo(w * 0.28, -h * 0.68, w * 0.26, -h * 0.5);
    g.quadraticCurveTo(w * 0.14, -h * 0.42, -w * 0.08, -h * 0.42);
    g.quadraticCurveTo(-w * 0.26, -h * 0.46, -w * 0.34, -h * 0.88);
    g.quadraticCurveTo(-w * 0.46, -h * 0.88, -w * 0.48, -h * 0.46);
    g.closePath();
  };
  e.pieza(c, cuerpo, "#e04848", { grosor: 9, sombraEn: 16 });
  // ribete dorado decorativo superior
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 12;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-w * 0.36, -h * 0.84);
  c.quadraticCurveTo(-w * 0.24, -h * 0.44, -w * 0.08, -h * 0.42);
  c.quadraticCurveTo(w * 0.14, -h * 0.42, w * 0.27, -h * 0.5);
  c.quadraticCurveTo(w * 0.32, -h * 0.67, w * 0.4, -h * 0.66);
  c.stroke();
  // voluta lateral dorada
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(-w * 0.26, -h * 0.32);
  c.quadraticCurveTo(w * 0.05, -h * 0.26, w * 0.28, -h * 0.36);
  c.stroke();
  // farol dorado delantero encendido
  c.fillStyle = "rgba(255,232,120,0.34)";
  p.circulo(c, w * 0.45, -h * 0.62, w * 0.13);
  c.fill();
  e.pieza(c, (g) => p.circulo(g, w * 0.45, -h * 0.62, 16), "#fff39c", { grosor: 5, plano: true });
  c.restore();
}

// ============================================================================
// PIEZAS DE ESCENARIOS COMPARTIDOS (árbol, chimenea y suelo de salón)
// ============================================================================
// arbolNavidad(c, x, suelo, h, t): árbol de Navidad apoyado en (x, suelo).
export function arbolNavidad(c, x, suelo, h, t) {
  const w = h * 0.62;
  // falda roja y tronco
  c.fillStyle = "#c93842";
  p.ovalo(c, x, suelo, w * 0.32, w * 0.07);
  c.fill();
  e.pieza(c, (g) => p.rectRedondo(g, x - w * 0.08, suelo - h * 0.14, w * 0.16, h * 0.14, 6), "#7a4a35", { grosor: 7, plano: true });

  // 4 capas frondosas de pino
  for (let i = 0; i < 4; i++) {
    const ty = suelo - h * (0.12 + i * 0.2);
    const tw = w * (1 - i * 0.2);
    const th = h * 0.34;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x, ty - th);
      g.lineTo(x + tw * 0.52, ty);
      g.quadraticCurveTo(x, ty + 28, x - tw * 0.52, ty);
      g.closePath();
    }, i % 2 ? "#2ab373" : "#1f8f5c", { grosor: 8, sombraEn: 14 });
  }
  // guirnalda dorada y bolas
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 8;
  c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const gy = suelo - h * (0.28 + i * 0.2);
    const gw = w * (0.34 - i * 0.075);
    c.beginPath();
    c.moveTo(x - gw, gy - 12);
    c.quadraticCurveTo(x, gy + 38, x + gw, gy - 12);
    c.stroke();
  }
  const bolas = [[-0.22, 0.24, "#ff5c5c"], [0.16, 0.29, "#ffc93c"], [-0.08, 0.42, "#3aa0ff"], [0.18, 0.48, "#ff5c5c"], [-0.14, 0.62, "#ffc93c"], [0.06, 0.69, "#3aa0ff"]];
  for (let i = 0; i < bolas.length; i++) {
    const [dx, dy, col] = bolas[i];
    const br = 0.8 + 0.2 * Math.sin(t * 4 + i * 1.7);
    e.pieza(c, (g) => p.circulo(g, x + dx * w, suelo - dy * h, Math.max(8, h * 0.025 * br)), col, { grosor: 5, plano: true });
  }
  // estrella dorada en la cima
  destello(c, x, suelo - h * 0.96, h * 0.095, "rgba(255,232,120,0.45)", 0);
  e.pieza(c, (g) => p.estrella(g, x, suelo - h * 0.96, 5, h * 0.068, h * 0.032), "#ffc93c", { grosor: 6, plano: true });
}

// chimenea(c, x, suelo, w, t): chimenea de ladrillo rojo con fuego animado y calcetines colgados.
export function chimenea(c, x, suelo, w, t) {
  const h = w * 0.86, left = x - w / 2, top = suelo - h;
  // cuerpo de ladrillo
  e.pieza(c, (g) => p.rectRedondo(g, left, top, w, h, 14), "#c45348", { grosor: 9, sombraEn: 16 });
  c.fillStyle = "rgba(130,38,32,0.4)";
  for (let r = 0; r < 6; r++) for (let col = 0; col < 5; col++) {
    const bx = left + 18 + col * (w / 5) + (r % 2 ? 22 : 0);
    if (bx + 40 < left + w - 12) c.fillRect(bx, top + 54 + r * (h * 0.13), w * 0.14, h * 0.08);
  }
  // repisa crema arriba
  e.pieza(c, (g) => p.rectRedondo(g, left - 28, top - 16, w + 56, 46, 12), "#fff3e0", { grosor: 8, plano: true });
  // hogar oscuro + fuego animado
  const fx = x - w * 0.3, fy = suelo - h * 0.56, fw = w * 0.6, fh = h * 0.56;
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(fx, suelo);
    g.lineTo(fx, fy + fw * 0.2);
    g.quadraticCurveTo(x, fy - fw * 0.18, fx + fw, fy + fw * 0.2);
    g.lineTo(fx + fw, suelo);
    g.closePath();
  }, "#2b212d", { grosor: 8, plano: true });
  // llamas
  c.save();
  for (const [col, kh, kw] of [["#ff4d3d", 1, 1], ["#ff9a2e", 0.72, 0.72], ["#ffe05c", 0.48, 0.46]]) {
    const fh2 = fh * 0.62 * kh;
    const wob = 14 * Math.sin(t * 9 + kh * 3);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x - fw * 0.28 * kw, suelo - 14);
    c.quadraticCurveTo(x - fw * 0.2 * kw, suelo - fh2 * 0.7, x + wob, suelo - fh2);
    c.quadraticCurveTo(x + fw * 0.2 * kw, suelo - fh2 * 0.65, x + fw * 0.28 * kw, suelo - 14);
    c.closePath();
    c.fill();
  }
  c.restore();
  // leños
  e.pieza(c, (g) => p.rectRedondo(g, x - fw * 0.26, suelo - 34, fw * 0.52, 28, 12), "#6e422e", { grosor: 6, plano: true });

  // 3 calcetines navideños colgando de la repisa
  const cols = ["#e04848", "#23a86b", "#3aa0ff"];
  for (let i = 0; i < 3; i++) {
    const sx = x + (i - 1) * w * 0.26, sy = top + 30;
    c.save();
    c.translate(sx, sy);
    c.rotate(Math.sin(t * 1.8 + i) * 0.04);
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-20, 0);
      g.lineTo(20, 0);
      g.lineTo(20, 62);
      g.quadraticCurveTo(44, 72, 36, 98);
      g.quadraticCurveTo(22, 114, -18, 102);
      g.closePath();
    }, cols[i], { grosor: 5, plano: true });
    e.pieza(c, (g) => p.rectRedondo(g, -24, -6, 48, 22, 8), "#ffffff", { grosor: 5, plano: true });
    c.restore();
  }
}

// sueloSalon(c, t, opts): fondo completo del salón frente a la chimenea (compartido por escenas 5 y 6).
export function sueloSalon(c, t, { chimeneaX = 540 } = {}) {
  // pared crema cálida con zócalo
  c.fillStyle = "#f5ead8";
  c.fillRect(-600, -400, 2300, 1800);
  c.fillStyle = "#ecdcc0";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 190, -200, 14, 1580);
  c.fillStyle = "#ffffff";
  c.fillRect(-600, 1290, 2300, 74);
  c.fillStyle = "#d9c4a3";
  c.fillRect(-600, 1280, 2300, 14);
  // suelo madera cálida
  c.fillStyle = "#e8a86b";
  c.fillRect(-600, 1360, 2300, 1000);
  c.fillStyle = "#d18f54";
  for (let i = -2; i < 9; i++) {
    c.fillRect(-600, 1360 + i * 105, 2300, 8);
  }
  // chimenea de fondo y guirnalda
  chimenea(c, chimeneaX, 1380, 440, t);
  guirnalda(c, -40, 560, 1120, 560, t, { comba: 60, n: 9 });
  // alfombra verde suave en el centro
  e.pieza(c, (g) => p.ovalo(g, 540, 1660, 560, 175), "#2ca877", { grosor: 8, plano: true });
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 8;
  p.ovalo(c, 540, 1660, 520, 148);
  c.stroke();
}
