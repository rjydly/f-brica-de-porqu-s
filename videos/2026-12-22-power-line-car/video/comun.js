// Lo que comparten todas las escenas de POWER LINE ON CAR? NEVER STEP OUT.
// Personajes, coche rojo (lateral, aéreo y cabina de cerca), poste, cable, arcos,
// anillos de voltaje, carretera bajo tormenta, calle de día, asfalto aéreo y accesorios.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ── Paleta y referencias comunes ───────────────────────────────────────────
export const SUELO_CALLE = 1380;
export const HORIZONTE = 1060;
export const ROJO = "#e03e3e";
export const ROJO_BRILLO = "#ff7676";
export const ASFALTO = "#383d54";
export const ASFALTO_DIA = "#5d6478";
export const AZUL_ELEC = "#3be8ff";
export const AMARILLO_ELEC = "#ffe24a";
export const NARANJA_EMERG = "#ff6a26";

// Personajes fijos del vídeo (misma ropa en todas las escenas).
export const TEO = { ...p.GENTE.teo };     // conductor (verde azulado)
export const NORA = { ...p.GENTE.nora };   // persona querida (naranja)
export const BRUNO = { ...p.GENTE.bruno }; // copiloto en el remate (azul)

// Datos precalculados con semilla para que todo vaya rápido y sin Math.random.
const azFondo = p.azar("fondo-tormenta");
const ARBOLES_FONDO = Array.from({ length: 16 }, (_, i) => ({
  x: -420 + i * 135 + azFondo.entre(-25, 25),
  r: azFondo.entre(62, 108),
  dy: azFondo.entre(-18, 12),
  tono: i % 3,
}));
const CASAS_FONDO = [
  { x: -290, w: 230, h: 160, techo: "#434c69", pared: "#5d6785", vent: true },
  { x: 30, w: 260, h: 185, techo: "#3d4661", pared: "#6c6475", vent: true },
  { x: 390, w: 220, h: 145, techo: "#47506c", pared: "#55647c", vent: false },
  { x: 690, w: 275, h: 195, techo: "#3a4259", pared: "#6e6878", vent: true },
  { x: 1030, w: 240, h: 165, techo: "#464f69", pared: "#56637a", vent: true },
  { x: 1320, w: 230, h: 155, techo: "#404861", pared: "#666273", vent: false },
];
const CASAS_DIA = [
  { x: -260, w: 250, h: 175, techo: "#d46a4c", pared: "#fff1d6", puerta: "#4b7bec" },
  { x: 60, w: 280, h: 205, techo: "#5878a8", pared: "#9be0c6", puerta: "#ffc93c" },
  { x: 420, w: 240, h: 165, techo: "#d97757", pared: "#ffe49e", puerta: "#ff6b6b" },
  { x: 740, w: 290, h: 195, techo: "#6482ad", pared: "#f7d6e0", puerta: "#17b3a3" },
  { x: 1090, w: 260, h: 175, techo: "#c96649", pared: "#fff0cf", puerta: "#37c98b" },
];
const GOTAS_CHARCO = Array.from({ length: 14 }, (_, i) => ({
  x: -180 + i * 115 + azFondo.entre(-30, 30),
  y: 1245 + azFondo.entre(0, 380),
  fase: azFondo.entre(0, 1),
  rx: azFondo.entre(24, 52),
}));

const azChispa = p.azar("chispas");
const RAYOS_SEMILLA = Array.from({ length: 24 }, () => ({
  ang: azChispa.entre(0, Math.PI * 2),
  v: azChispa.entre(0.65, 1.35),
  l: azChispa.entre(28, 72),
  fase: azChispa.entre(0, 1),
}));

const azHumo = p.azar("humo-coche");
const BOLAS_HUMO = Array.from({ length: 12 }, (_, i) => ({
  dx: azHumo.entre(-55, 55),
  r0: azHumo.entre(26, 46),
  fase: i / 12,
  deriva: azHumo.entre(70, 170),
}));

const azGrieta = p.azar("grietas-asfalto");
const GRIETAS = Array.from({ length: 18 }, () => ({
  x: azGrieta.entre(-80, 1160),
  y: azGrieta.entre(300, 1800),
  ang: azGrieta.entre(0, Math.PI),
  len: azGrieta.entre(55, 150),
}));

// ── Sombras y siluetas de persona ──────────────────────────────────────────

/**
 * Sombra elíptica apoyada en el suelo bajo un coche, poste o persona.
 */
export function sombra(c, x, y, rx, ry = rx * 0.16, a = 0.28) {
  c.save();
  c.fillStyle = `rgba(18,16,38,${p.limita(a)})`;
  p.ovalo(c, x, y, Math.max(0.5, rx), Math.max(0.5, ry));
  c.fill();
  c.restore();
}

/**
 * Dibuja una persona real de p.persona teñida como silueta (misma anatomía y pelo).
 * opciones: las mismas de p.persona (x, suelo, alto, quien, pose, cara, mira, t, manoI, manoD...).
 * color: tono de teñido ("#1c183c" para misterio, AMARILLO_ELEC para fantasma eléctrico).
 * fuerza: 1 = silueta sólida, 0.72 = translúcida manteniendo algo de expresión.
 * opacidad: opacidad total de la capa (0..1).
 */
export function personaSilueta(c, opciones, { color = "#211c40", fuerza = 1, opacidad = 1, brillo = false } = {}) {
  if (opacidad <= 0.005) return;
  p.enCapa(c, (g) => {
    p.persona(g, e, opciones);
  }, {
    opacidad,
    despues: (g, capa) => {
      g.save();
      if (brillo) {
        g.globalCompositeOperation = "destination-over";
        g.shadowColor = color;
        g.shadowBlur = 24;
        g.drawImage(capa, 0, 0);
        g.shadowBlur = 0;
      }
      g.globalCompositeOperation = "source-atop";
      g.globalAlpha = p.limita(fuerza);
      g.fillStyle = color;
      g.fillRect(0, 0, capa.width, capa.height);
      g.restore();
    },
  });
}

// ── Electricidad, chispas, llamas y humo ───────────────────────────────────

/**
 * Arco eléctrico dentado entre (x0, y0) y (x1, y1), determinista y parpadeante con t.
 */
export function arco(c, x0, y0, x1, y1, t, {
  color = AMARILLO_ELEC,
  nucleo = "#fffdf0",
  grosor = 12,
  desv = 28,
  seg = 8,
  semilla = 1,
  opacidad = 1,
  contorno = true,
} = {}) {
  if (opacidad <= 0.01) return;
  const dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy);
  if (dist < 2) return;
  const nx = -dy / dist, ny = dx / dist;
  const paso = Math.floor(t * 16);
  const pts = [[x0, y0]];
  for (let i = 1; i < seg; i++) {
    const u = i / seg;
    const n = Math.sin((paso * 17.3 + i * 41.7 + semilla * 13.1) * 1.91) * 0.65
      + Math.cos((paso * 7.1 + i * 29.3 + semilla * 3.7) * 2.37) * 0.35;
    const amp = desv * Math.sin(Math.PI * u);
    pts.push([x0 + dx * u + nx * n * amp, y0 + dy * u + ny * n * amp]);
  }
  pts.push([x1, y1]);

  c.save();
  c.globalAlpha *= p.limita(opacidad);
  c.lineCap = "round";
  c.lineJoin = "round";
  const trazar = () => {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  };
  if (contorno) {
    trazar();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = grosor * 1.85;
    c.stroke();
  }
  trazar();
  c.strokeStyle = color;
  c.lineWidth = grosor;
  c.stroke();
  trazar();
  c.strokeStyle = nucleo;
  c.lineWidth = Math.max(2, grosor * 0.38);
  c.stroke();
  c.restore();
}

/**
 * Estallido de chispas radiales/parabólicas centrado en (x, y).
 */
export function chispas(c, x, y, t, {
  n = 14,
  radio = 190,
  fuerza = 1,
  color = AMARILLO_ELEC,
  semilla = 1,
  arriba = true,
  conEstrella = true,
} = {}) {
  if (fuerza <= 0.02) return;
  const f = p.limita(fuerza);
  c.save();
  if (conEstrella) {
    const r = (46 + 18 * Math.sin(t * 36 + semilla)) * f;
    c.save();
    c.translate(x, y);
    c.rotate(t * 4.5 + semilla);
    p.estrella(c, 0, 0, 8, Math.max(1, r * 1.45), Math.max(1, r * 0.45));
    c.fillStyle = e.color.contorno;
    c.lineWidth = 10;
    c.strokeStyle = e.color.contorno;
    c.stroke();
    c.fillStyle = color;
    c.fill();
    p.estrella(c, 0, 0, 8, Math.max(1, r * 0.85), Math.max(1, r * 0.25));
    c.fillStyle = "#fffdf2";
    c.fill();
    c.restore();
  }

  c.lineCap = "round";
  const count = Math.min(n, RAYOS_SEMILLA.length);
  for (let i = 0; i < count; i++) {
    const s = RAYOS_SEMILLA[i];
    const u = (t * 2.4 * s.v + s.fase + semilla * 0.17) % 1;
    const ang = arriba ? -Math.PI + (s.ang % Math.PI) * 1.0 + Math.sin(semilla + i) * 0.25 : s.ang;
    const d = radio * s.v * u * (0.65 + 0.35 * f);
    const grav = arriba ? 190 * u * u : 60 * u * u;
    const px = x + Math.cos(ang) * d;
    const py = y + Math.sin(ang) * d + grav;
    const tx = x + Math.cos(ang) * Math.max(0, d - s.l * (1 - 0.55 * u));
    const ty = y + Math.sin(ang) * Math.max(0, d - s.l * (1 - 0.55 * u)) + grav * 0.72;
    const a = (1 - u) * f;
    if (a < 0.04) continue;
    c.globalAlpha = a;
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 14 * (1 - 0.45 * u);
    c.beginPath(); c.moveTo(tx, ty); c.lineTo(px, py); c.stroke();
    c.strokeStyle = i % 3 === 0 ? "#fffbe0" : color;
    c.lineWidth = 7 * (1 - 0.45 * u);
    c.beginPath(); c.moveTo(tx, ty); c.lineTo(px, py); c.stroke();
  }
  c.restore();
}

/**
 * Llamas animadas de tres capas que salen de la línea base centrada en (x, y).
 */
export function llamas(c, x, y, w, h, t, { fuerza = 1, semilla = 1 } = {}) {
  if (fuerza <= 0.02) return;
  const capas = [["#ff4d3d", 1, 1], ["#ff9a2e", 0.76, 0.75], ["#ffe05c", 0.5, 0.48]];
  capas.forEach(([color, ka, kh], j) => {
    const n = 5, W = w * ka, H = h * kh * fuerza;
    const camino = (g) => {
      g.beginPath();
      g.moveTo(x - W / 2, y);
      for (let i = 0; i < n; i++) {
        const x0 = x - W / 2 + (W * i) / n;
        const x1 = x0 + W / n;
        const m = 1 - Math.abs((i + 0.5) / n - 0.5) * 1.25;
        const punta = H * m * (0.82 + 0.26 * Math.sin(t * (8 + i) + i * 2.1 + semilla + j));
        const dx = 20 * Math.sin(t * 6.5 + i * 1.7 + semilla);
        g.bezierCurveTo(
          x0 - 10, y - punta * 0.45,
          x0 + W / n / 2 + dx - 8, y - punta * 0.62,
          x0 + W / n / 2 + dx, y - punta,
        );
        g.bezierCurveTo(
          x0 + W / n / 2 + dx + 12, y - punta * 0.55,
          x1 + 6, y - punta * 0.4,
          x1, y - (i < n - 1 ? H * 0.16 : 0),
        );
      }
      g.quadraticCurveTo(x, y + 20, x - W / 2, y);
      g.closePath();
    };
    e.pieza(c, camino, color, { plano: true, sinBorde: j > 0, grosor: 6 });
  });
}

/**
 * Penacho de humo gris que sube y se dispersa con el viento desde (x, y).
 */
export function humo(c, x, y, t, { n = 10, escala = 1, fuerza = 1, color = "#6d738c", semilla = 1 } = {}) {
  if (fuerza <= 0.02) return;
  const f = p.limita(fuerza);
  c.save();
  const count = Math.min(n, BOLAS_HUMO.length);
  for (let i = 0; i < count; i++) {
    const b = BOLAS_HUMO[i];
    const u = (t * 0.42 + b.fase + semilla * 0.13) % 1;
    const bx = x + b.dx * escala * (0.4 + u) + b.deriva * escala * u * u;
    const by = y - u * 310 * escala;
    const r = Math.max(1, (b.r0 + u * 54) * escala);
    c.globalAlpha = 0.72 * f * Math.sin(Math.PI * Math.min(1, u * 1.15));
    c.fillStyle = p.mezclaColor(color, "#adb3c7", u * 0.5);
    p.circulo(c, bx, by, r);
    c.fill();
  }
  c.restore();
}

// ── Fondos y sitios completos ──────────────────────────────────────────────

/**
 * Carretera suburbana bajo tormenta (llena todo el fotograma).
 */
export function carreteraTormenta(c, t, {
  horizonte = HORIZONTE,
  viento = 0.75,
  flash = 0,
  flashX = 560,
  flashColor = AMARILLO_ELEC,
  desplaza = 0,
  conFarola = true,
  farolaX = 885,
  oscuro = 0,
} = {}) {
  e.cielo(c, { tiempo: "nublado", t, viento, suelo: horizonte });

  if (oscuro > 0) {
    c.save();
    c.fillStyle = `rgba(24,25,52,${p.limita(oscuro) * 0.42})`;
    c.fillRect(-600, -400, 2400, 2800);
    c.restore();
  }

  if (flash > 0.01) {
    const g = c.createRadialGradient(flashX, horizonte - 120, 40, flashX, horizonte - 120, 920);
    g.addColorStop(0, p.alfa(flashColor, 0.58 * flash));
    g.addColorStop(1, p.alfa(flashColor, 0));
    c.fillStyle = g;
    c.fillRect(-600, -400, 2400, 2800);
  }

  c.save();
  // Colina lejana
  c.fillStyle = "#3f5361";
  c.beginPath();
  c.moveTo(-600, horizonte + 30);
  c.quadraticCurveTo(180 + desplaza * 0.25, horizonte - 150, 720 + desplaza * 0.25, horizonte - 75);
  c.quadraticCurveTo(1180 + desplaza * 0.25, horizonte - 165, 1750, horizonte + 30);
  c.closePath();
  c.fill();

  // Árboles del fondo
  const mov = desplaza * 0.65;
  for (const a of ARBOLES_FONDO) {
    const ax = a.x + mov;
    const ay = horizonte - 42 + a.dy;
    c.fillStyle = ["#2c3e4d", "#334756", "#3d5461"][a.tono];
    p.circulo(c, ax, ay, a.r);
    c.fill();
    p.circulo(c, ax + a.r * 0.55, ay + 18, a.r * 0.72);
    c.fill();
  }

  // Casas suburbanas apagadas con ventanas cálidas
  for (const casa of CASAS_FONDO) {
    const cx = casa.x + mov * 0.9;
    const cy = horizonte - casa.h + 12;
    c.fillStyle = casa.pared;
    c.fillRect(cx, cy, casa.w, casa.h);
    c.fillStyle = p.oscurece(casa.pared, 0.16);
    c.fillRect(cx + casa.w * 0.72, cy, casa.w * 0.28, casa.h);
    c.fillStyle = casa.techo;
    p.poligono(c, [[cx - 22, cy + 6], [cx + casa.w / 2, cy - 68], [cx + casa.w + 22, cy + 6]]);
    c.fill();
    c.fillRect(cx + casa.w * 0.7, cy - 58, 28, 46);
    const wcols = casa.w > 240 ? [0.18, 0.52] : [0.22, 0.56];
    for (let i = 0; i < wcols.length; i++) {
      const wx = cx + casa.w * wcols[i], wy = cy + casa.h * 0.32;
      c.fillStyle = casa.vent && i === 0 ? "#ffd97d" : "#3a4563";
      p.rectRedondo(c, wx, wy, 48, 52, 6);
      c.fill();
      if (casa.vent && i === 0) {
        c.fillStyle = "rgba(255,217,125,0.22)";
        p.circulo(c, wx + 24, wy + 26, 48);
        c.fill();
      }
      c.fillStyle = "#2b3248";
      c.fillRect(wx + 22, wy, 4, 52);
      c.fillRect(wx, wy + 24, 48, 4);
    }
  }

  // Valla baja de madera a lo largo de la acera
  const yValla = horizonte + 6;
  c.fillStyle = "#4c4654";
  c.fillRect(-500, yValla - 26, 2200, 10);
  c.fillRect(-500, yValla - 6, 2200, 10);
  for (let i = -10; i < 42; i++) {
    c.fillStyle = i % 2 ? "#595161" : "#4f4857";
    c.fillRect(i * 46 + ((desplaza * 0.9) % 46), yValla - 42, 16, 56);
  }

  // Farola urbana con halo de luz cálida en la lluvia
  if (conFarola) {
    const fx = farolaX + desplaza * 0.35;
    c.fillStyle = "#393d57";
    c.fillRect(fx - 8, horizonte - 390, 16, 470);
    c.beginPath();
    c.moveTo(fx - 6, horizonte - 385);
    c.quadraticCurveTo(fx - 18, horizonte - 420, fx - 76, horizonte - 404);
    c.lineWidth = 14;
    c.strokeStyle = "#393d57";
    c.lineCap = "round";
    c.stroke();
    const gLuz = c.createRadialGradient(fx - 76, horizonte - 394, 8, fx - 76, horizonte - 260, 260);
    gLuz.addColorStop(0, "rgba(255,233,153,0.45)");
    gLuz.addColorStop(1, "rgba(255,233,153,0)");
    c.fillStyle = gLuz;
    p.poligono(c, [[fx - 102, horizonte - 392], [fx - 50, horizonte - 392], [fx + 100, horizonte + 150], [fx - 260, horizonte + 150]]);
    c.fill();
    e.caja(c, fx - 104, horizonte - 416, 56, 22, 9, "#ffe999", { plano: true, grosor: 4 });
  }

  // Franja de césped húmedo
  c.fillStyle = "#3a6355";
  c.fillRect(-600, horizonte + 8, 2400, 62);
  c.fillStyle = "#487866";
  c.fillRect(-600, horizonte + 8, 2400, 16);

  // Acera de losas y bordillo
  const yAcera = horizonte + 62;
  c.fillStyle = "#7a8296";
  c.fillRect(-600, yAcera, 2400, 56);
  c.fillStyle = "#5a6175";
  c.fillRect(-600, yAcera + 54, 2400, 24);
  c.strokeStyle = "#565d70";
  c.lineWidth = 4;
  for (let i = -5; i < 16; i++) {
    const lx = i * 160 + (desplaza % 160);
    c.beginPath(); c.moveTo(lx, yAcera); c.lineTo(lx - 26, yAcera + 56); c.stroke();
  }

  // Asfalto mojado con bandas de textura y brillo
  const yAsfalto = yAcera + 74;
  c.fillStyle = ASFALTO;
  c.fillRect(-600, yAsfalto, 2400, 1200);
  const gAsf = c.createLinearGradient(0, yAsfalto, 0, yAsfalto + 740);
  gAsf.addColorStop(0, "rgba(130,148,195,0.22)");
  gAsf.addColorStop(0.42, "rgba(44,49,78,0.08)");
  gAsf.addColorStop(0.76, "rgba(26,30,52,0.34)");
  gAsf.addColorStop(1, "rgba(18,20,38,0.52)");
  c.fillStyle = gAsf;
  c.fillRect(-600, yAsfalto, 2400, 1100);

  // Brillos húmedos horizontales (reflejo difuso del cielo/casas)
  c.fillStyle = "rgba(128,154,205,0.10)";
  for (const [rx, ry, rw, rh] of [[-120, yAsfalto + 180, 420, 32], [410, yAsfalto + 360, 520, 38], [50, yAsfalto + 470, 620, 44]]) {
    p.rectRedondo(c, rx + (desplaza * 0.3) % 180, ry, rw, rh, rh / 2);
    c.fill();
  }

  // Línea amarilla discontinua de la calzada
  const yLinea = yAsfalto + 295;
  c.fillStyle = "#dcb84a";
  for (let i = -4; i < 12; i++) {
    const lx = i * 240 + (desplaza % 240);
    p.rectRedondo(c, lx, yLinea, 126, 20, 6);
    c.fill();
  }

  // Grietas sutiles en el primer término del asfalto
  c.strokeStyle = "rgba(20,22,40,0.38)";
  c.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const gx = 90 + i * 195;
    const gy = yAsfalto + 380 + (i % 2) * 85;
    c.beginPath();
    c.moveTo(gx, gy);
    c.lineTo(gx + 34, gy + 16);
    c.lineTo(gx + 68, gy + 6);
    c.stroke();
  }

  // Charcos y ondas de gotas de lluvia en el suelo
  for (const ch of GOTAS_CHARCO) {
    const px = ch.x + (desplaza * 0.45) % 240;
    const py = Math.max(yAsfalto + 42, ch.y);
    const u = (t * 0.9 + ch.fase) % 1;
    c.fillStyle = "rgba(116,162,219,0.22)";
    p.ovalo(c, px, py, ch.rx * 1.45, ch.rx * 0.30);
    c.fill();
    c.strokeStyle = `rgba(210,230,255,${0.48 * (1 - u)})`;
    c.lineWidth = 3;
    p.ovalo(c, px, py, Math.max(2, ch.rx * (0.2 + 0.95 * u)), Math.max(1, ch.rx * (0.04 + 0.2 * u)));
    c.stroke();
  }

  // Reflejo del flash en el asfalto mojado
  if (flash > 0.01) {
    const gf = c.createRadialGradient(flashX, yAsfalto + 210, 20, flashX, yAsfalto + 210, 560);
    gf.addColorStop(0, p.alfa(flashColor, 0.48 * flash));
    gf.addColorStop(1, p.alfa(flashColor, 0));
    c.fillStyle = gf;
    p.ovalo(c, flashX, yAsfalto + 210, 580, 175);
    c.fill();
  }
  c.restore();
}

/**
 * Capa de lluvia diagonal que cae delante de la escena.
 */
export function lluviaEncima(c, t, { fuerza = 0.85, opacidad = 0.42 } = {}) {
  e.lluvia(c, t, { tiempo: "nublado", fuerza, opacidad });
}

/**
 * Calle suburbana tranquila y soleada (escena 13): sin postes ni cables.
 */
export function calleDia(c, t, { horizonte = HORIZONTE, desplaza = 0 } = {}) {
  e.cielo(c, { tiempo: "despejado", t, viento: 0.2, suelo: horizonte });

  c.save();
  c.fillStyle = "#76cf72";
  c.beginPath();
  c.moveTo(-600, horizonte + 30);
  c.quadraticCurveTo(220, horizonte - 120, 740, horizonte - 58);
  c.quadraticCurveTo(1160, horizonte - 138, 1750, horizonte + 30);
  c.closePath();
  c.fill();

  const mov = ((desplaza * 0.45) % 1400);
  for (let rep = -1; rep <= 1; rep++) {
    for (let i = 0; i < 6; i++) {
      const ax = i * 245 - 60 + mov + rep * 1470;
      c.fillStyle = "#8a5a44";
      c.fillRect(ax - 12, horizonte - 80, 24, 110);
      c.fillStyle = i % 2 ? "#4cb556" : "#5ac462";
      p.circulo(c, ax, horizonte - 115, 76);
      c.fill();
      c.fillStyle = "#7ad67c";
      p.circulo(c, ax - 18, horizonte - 134, 42);
      c.fill();
    }
  }

  const mc = ((desplaza * 0.72) % 1650);
  for (let rep = -1; rep <= 1; rep++) {
    for (const casa of CASAS_DIA) {
      const cx = casa.x + mc + rep * 1650;
      if (cx > 1500 || cx + casa.w < -400) continue;
      const cy = horizonte - casa.h + 18;
      c.fillStyle = casa.pared;
      c.fillRect(cx, cy, casa.w, casa.h);
      c.fillStyle = casa.techo;
      p.poligono(c, [[cx - 22, cy + 6], [cx + casa.w / 2, cy - 68], [cx + casa.w + 22, cy + 6]]);
      c.fill();
      c.fillStyle = casa.puerta;
      p.rectRedondo(c, cx + casa.w * 0.42, cy + casa.h - 86, 48, 86, 8);
      c.fill();
      for (const f of [0.14, 0.68]) {
        c.fillStyle = "#bfe8ff";
        p.rectRedondo(c, cx + casa.w * f, cy + 44, 52, 54, 7);
        c.fill();
        c.strokeStyle = "#ffffff";
        c.lineWidth = 6;
        c.stroke();
      }
    }
  }

  const yValla = horizonte + 14;
  c.fillStyle = "#f4f7fc";
  c.fillRect(-500, yValla - 26, 2200, 9);
  c.fillRect(-500, yValla - 8, 2200, 9);
  for (let i = -12; i < 48; i++) {
    const px = i * 40 + (desplaza % 40);
    c.fillRect(px, yValla - 42, 16, 56);
  }

  c.fillStyle = "#62c25d";
  c.fillRect(-600, horizonte + 12, 2400, 56);
  const yAcera = horizonte + 62;
  c.fillStyle = "#d9dee8";
  c.fillRect(-600, yAcera, 2400, 58);
  c.strokeStyle = "#bcc4d4";
  c.lineWidth = 4;
  for (let i = -6; i < 18; i++) {
    const lx = i * 160 + (desplaza % 160);
    c.beginPath(); c.moveTo(lx, yAcera); c.lineTo(lx - 28, yAcera + 58); c.stroke();
  }
  c.fillStyle = "#f2c138";
  c.fillRect(-600, yAcera + 54, 2400, 26);

  const yAsf = yAcera + 78;
  c.fillStyle = ASFALTO_DIA;
  c.fillRect(-600, yAsf, 2400, 1100);
  c.fillStyle = "#eef2f8";
  for (let i = -4; i < 14; i++) {
    const lx = i * 240 + (desplaza % 240);
    p.rectRedondo(c, lx, yAsf + 290, 128, 20, 6);
    c.fill();
  }
  c.restore();
}

/**
 * Carretera de asfalto mojado vista desde arriba (escena 7) o en vista 3/4 elevada (escena 8).
 */
export function asfaltoAereo(c, t, { charcos = 0, conBordes = true, yLinea = 960, modo34 = false } = {}) {
  c.save();
  c.fillStyle = "#34394f";
  c.fillRect(-600, -400, 2400, 2800);

  if (conBordes && !modo34) {
    c.fillStyle = "#386352";
    c.fillRect(-600, -300, 2400, 740);
    c.fillRect(-600, 1480, 2400, 800);
    c.fillStyle = "#7a8296";
    c.fillRect(-600, 440, 2400, 82);
    c.fillRect(-600, 1400, 2400, 82);
    c.fillStyle = "#5c6478";
    c.fillRect(-600, 514, 2400, 18);
    c.fillRect(-600, 1390, 2400, 18);
    c.strokeStyle = "#5a6275";
    c.lineWidth = 4;
    for (let i = -4; i < 14; i++) {
      c.beginPath(); c.moveTo(i * 150, 440); c.lineTo(i * 150, 516); c.stroke();
      c.beginPath(); c.moveTo(i * 150, 1406); c.lineTo(i * 150, 1482); c.stroke();
    }
    for (const [ax, ay, ar] of [[120, 385, 65], [430, 370, 58], [860, 380, 72], [220, 1555, 76], [690, 1545, 64], [960, 1565, 58]]) {
      c.fillStyle = "#2d5246";
      p.circulo(c, ax, ay, ar);
      c.fill();
    }
  } else if (modo34) {
    c.fillStyle = "#3a6355";
    c.fillRect(-600, -300, 2400, 890);
    c.fillStyle = "#487866";
    c.fillRect(-600, 540, 2400, 50);
    c.fillStyle = "#7a8296";
    c.fillRect(-600, 590, 2400, 84);
    c.fillStyle = "#596073";
    c.fillRect(-600, 670, 2400, 24);
    c.strokeStyle = "#565d70";
    c.lineWidth = 5;
    for (let i = -4; i < 12; i++) {
      c.beginPath(); c.moveTo(i * 180, 590); c.lineTo(i * 180 - 30, 674); c.stroke();
    }
    for (const [ax, ay, ar] of [[180, 520, 82], [490, 505, 68], [890, 520, 88]]) {
      c.fillStyle = "#2d4c46";
      p.circulo(c, ax, ay, ar);
      c.fill();
    }
  }

  c.strokeStyle = "rgba(25,28,44,0.45)";
  c.lineWidth = 4;
  c.lineCap = "round";
  for (const g of GRIETAS) {
    if (modo34 && g.y < 710) continue;
    c.beginPath();
    c.moveTo(g.x, g.y);
    c.lineTo(g.x + Math.cos(g.ang) * g.len * 0.5, g.y + Math.sin(g.ang) * g.len * 0.5);
    c.lineTo(g.x + Math.cos(g.ang + 0.35) * g.len, g.y + Math.sin(g.ang + 0.35) * g.len);
    c.stroke();
  }

  c.fillStyle = "#dcb84a";
  for (let i = -3; i < 10; i++) {
    p.rectRedondo(c, i * 210 + 30, yLinea - 10, 118, 20, 6);
    c.fill();
  }

  if (charcos > 0.01) {
    const k = p.limita(charcos);
    const lista = [
      [540, 740, 210, 85],
      [760, 1160, 260, 105],
      [940, 930, 175, 115],
      [270, 1210, 185, 76],
    ];
    for (let i = 0; i < lista.length; i++) {
      const [cx, cy, rx, ry] = lista[i];
      const sr = 0.25 + 0.85 * k;
      c.save();
      c.fillStyle = `rgba(62,162,248,${0.46 * k})`;
      p.ovalo(c, cx, cy, rx * sr, ry * sr);
      c.fill();
      c.strokeStyle = `rgba(175,222,255,${0.65 * k})`;
      c.lineWidth = 6;
      c.stroke();
      const u = (t * 0.85 + i * 0.27) % 1;
      c.strokeStyle = `rgba(225,245,255,${0.6 * (1 - u) * k})`;
      c.lineWidth = 4;
      p.ovalo(c, cx, cy, Math.max(2, rx * sr * 0.55 * u), Math.max(1, ry * sr * 0.55 * u));
      c.stroke();
      c.restore();
    }
  }
  c.restore();
}

/**
 * Borde perimetral naranja de emergencia para la escena 10 (única excepción: incendio).
 */
export function bordeEmergencia(c, t, { opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  const pulso = 0.88 + 0.12 * Math.sin(t * 7);
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = p.limita(opacidad) * pulso;
  const g = 34;
  c.strokeStyle = e.color.contorno;
  c.lineWidth = g + 16;
  p.rectRedondo(c, g / 2, g / 2, p.W - g, p.H - g, 42);
  c.stroke();
  c.strokeStyle = NARANJA_EMERG;
  c.lineWidth = g;
  p.rectRedondo(c, g / 2, g / 2, p.W - g, p.H - g, 42);
  c.stroke();
  c.fillStyle = "#ffc93c";
  const marcas = [[22, 130], [22, 180], [p.W - 46, 130], [p.W - 46, 180]];
  for (const [mx, my] of marcas) {
    p.poligono(c, [[mx, my], [mx + 24, my - 16], [mx + 24, my + 8], [mx, my + 24]]);
    c.fill();
  }
  c.restore();
}

// ── Poste de madera y cable eléctrico ──────────────────────────────────────

/**
 * Poste eléctrico de madera apoyado en (x, suelo) de alto h.
 */
export function poste(c, x, suelo, h, { roto = 0, lado = 1, t = 0, conCables = false, vivo = 0, conTransformador = true } = {}) {
  const wBase = h * 0.068;
  const wTope = h * 0.044;
  const hQuiebre = h * 0.50;
  const ang = p.limita(roto) * 0.52 * lado;

  const cruzaRel = -(h - hQuiebre) * 0.88;
  const puntaRelX = lado * wBase * 2.1;
  const puntaRelY = cruzaRel - 12;

  const cos = Math.cos(ang), sin = Math.sin(ang);
  const bx = x, by = suelo - hQuiebre;
  const puntaX = bx + puntaRelX * cos - puntaRelY * sin;
  const puntaY = by + puntaRelX * sin + puntaRelY * cos;

  e.objeto(c, (c) => {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x - wBase / 2, suelo);
      g.lineTo(x + wBase / 2, suelo);
      g.lineTo(x + p.mezcla(wBase, wTope, 0.5) / 2, by + (roto > 0.02 ? 12 : 0));
      if (roto > 0.02) {
        g.lineTo(x + wBase * 0.16, by - 16);
        g.lineTo(x - wBase * 0.06, by + 18);
        g.lineTo(x - wBase * 0.28, by - 10);
      }
      g.lineTo(x - p.mezcla(wBase, wTope, 0.5) / 2, by + (roto > 0.02 ? 10 : 0));
      g.closePath();
    }, "#8c5a3c", { grosor: 6 });

    c.strokeStyle = "#6e442c";
    c.lineWidth = Math.max(3, wBase * 0.09);
    c.lineCap = "round";
    for (const dx of [-0.22, 0.08, 0.26]) {
      c.beginPath();
      c.moveTo(x + wBase * dx, suelo - 18);
      c.lineTo(x + wBase * dx * 0.9, by + 28);
      c.stroke();
    }

    c.save();
    c.translate(bx, by);
    c.rotate(ang);
    const hArriba = h - hQuiebre;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-p.mezcla(wBase, wTope, 0.5) / 2, 0);
      if (roto > 0.02) {
        g.lineTo(-wBase * 0.26, -12);
        g.lineTo(-wBase * 0.04, 16);
        g.lineTo(wBase * 0.20, -14);
      }
      g.lineTo(p.mezcla(wBase, wTope, 0.5) / 2, 0);
      g.lineTo(wTope / 2, -hArriba);
      g.lineTo(-wTope / 2, -hArriba);
      g.closePath();
    }, "#8c5a3c", { grosor: 6 });

    c.strokeStyle = "#6e442c";
    c.lineWidth = Math.max(3, wBase * 0.08);
    for (const dx of [-0.18, 0.14]) {
      c.beginPath();
      c.moveTo(wBase * dx * 0.7, -26);
      c.lineTo(wTope * dx * 0.8, -hArriba + 22);
      c.stroke();
    }

    if (conTransformador) {
      e.caja(c, -lado * wBase * 1.48 - (lado > 0 ? wBase * 0.2 : -wBase * 0.2), -hArriba * 0.62, wBase * 1.25, h * 0.145, 14, "metal", { grosor: 6 });
      e.caja(c, -lado * wBase * 1.56 - (lado > 0 ? wBase * 0.2 : -wBase * 0.2), -hArriba * 0.635, wBase * 1.41, 16, 8, "#8e99b5", { plano: true, grosor: 4 });
    }

    const cw = wBase * 5.2;
    const ch = wBase * 0.56;
    c.strokeStyle = "#8a94ad";
    c.lineWidth = Math.max(4, wBase * 0.15);
    c.beginPath();
    c.moveTo(0, cruzaRel + wBase * 1.15);
    c.lineTo(-cw * 0.3, cruzaRel + ch / 2);
    c.moveTo(0, cruzaRel + wBase * 1.15);
    c.lineTo(cw * 0.3, cruzaRel + ch / 2);
    c.stroke();

    e.caja(c, -cw / 2, cruzaRel - ch / 2, cw, ch, 9, "#73462d", { grosor: 6 });

    for (const f of [-0.41, 0, 0.41]) {
      const ix = cw * f, iy = cruzaRel - ch / 2;
      e.caja(c, ix - wBase * 0.24, iy - wBase * 0.62, wBase * 0.48, wBase * 0.62, 7, "#b8cfe0", { grosor: 5 });
      e.caja(c, ix - wBase * 0.30, iy - wBase * 0.44, wBase * 0.60, wBase * 0.14, 5, "#8da8bf", { plano: true, sinBorde: true });
      e.caja(c, ix - wBase * 0.30, iy - wBase * 0.24, wBase * 0.60, wBase * 0.14, 5, "#8da8bf", { plano: true, sinBorde: true });
      if (vivo > 0.05) {
        arco(c, ix - 16, iy - wBase * 0.68, ix + 18, iy - wBase * 0.55, t + f * 3, { grosor: 6, desv: 14, seg: 5, semilla: f * 10, opacidad: vivo });
      }
    }

    if (conCables) {
      for (const f of [-0.41, 0, 0.41]) {
        const ix = cw * f, iy = cruzaRel - ch / 2 - wBase * 0.55;
        c.strokeStyle = "#212233";
        c.lineWidth = Math.max(7, wBase * 0.18);
        c.beginPath();
        c.moveTo(-600, iy + 26);
        c.quadraticCurveTo(-240, iy + 68, ix, iy);
        c.quadraticCurveTo(240, iy + 68, 600, iy + 26);
        c.stroke();
        if (vivo > 0.05) {
          arco(c, -260, iy + 40, ix + 240, iy + 40, t + f * 5, { grosor: 7, desv: 18, seg: 9, semilla: 3 + f * 9, opacidad: vivo * 0.9 });
        }
      }
    }
    c.restore();

    if (roto > 0.05 && roto < 0.98) {
      for (let i = 0; i < 6; i++) {
        const u = roto;
        const ax = bx + lado * (35 + i * 32) * u;
        const ay = by - 55 * u + 190 * u * u + (i % 3) * 18;
        c.save();
        c.translate(ax, ay);
        c.rotate(u * (3 + i) * lado);
        e.caja(c, -18, -5, 36, 10, 3, "#a86f4c", { plano: true, grosor: 3 });
        c.restore();
      }
    }
  });

  return { puntaX, puntaY, baseX: x, baseY: suelo, cruzaY: by + cruzaRel * cos };
}

/**
 * Cable eléctrico grueso con curva catenaria entre (x0, y0) y (x1, y1).
 */
export function cable(c, x0, y0, x1, y1, {
  comba = 110,
  grosor = 16,
  vivo = 0,
  t = 0,
  cola = null,
  semilla = 1,
  chispasEnFin = true,
} = {}) {
  const mx = (x0 + x1) / 2, my = Math.max(y0, y1) * 0.35 + ((y0 + y1) / 2) * 0.65 + comba;
  const trazar = (g) => {
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(mx, my, x1, y1);
    if (cola) {
      const [cx, cy] = cola;
      g.quadraticCurveTo((x1 + cx) / 2 + 24, (y1 + cy) / 2 + 32, cx, cy);
    }
  };
  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  trazar(c);
  c.strokeStyle = e.color.contorno;
  c.lineWidth = grosor + 12;
  c.stroke();
  trazar(c);
  c.strokeStyle = "#222436";
  c.lineWidth = grosor;
  c.stroke();
  trazar(c);
  c.strokeStyle = "#4d5270";
  c.lineWidth = Math.max(2, grosor * 0.25);
  c.stroke();
  c.restore();

  if (vivo > 0.04) {
    arco(c, x0, y0, x1, y1, t, { grosor: 9 * (0.6 + 0.4 * vivo), desv: 26, seg: 9, semilla, opacidad: vivo });
    if (cola) {
      arco(c, x1, y1, cola[0], cola[1], t + 0.3, { grosor: 9 * (0.6 + 0.4 * vivo), desv: 22, seg: 6, semilla: semilla + 4, opacidad: vivo });
    }
    if (chispasEnFin) {
      const px = cola ? cola[0] : x1, py = cola ? cola[1] : y1;
      chispas(c, px, py, t, { n: 12, radio: 155, fuerza: vivo, semilla: semilla + 2 });
    }
  }
}

// ── Anillos de voltaje en el suelo ─────────────────────────────────────────

/**
 * Anillos concéntricos luminosos de voltaje (rojo intenso → naranja → amarillo pálido).
 */
export function anillos(c, x, y, rMax, t, {
  fuerza = 1,
  escalaY = 1,
  humedo = 0,
  opacidad = 1,
  pulso = true,
  estiraDer = 0,
} = {}) {
  if (fuerza <= 0.01 || rMax <= 4 || opacidad <= 0.01) return;
  const colores = ["#ff2e3d", "#ff5926", "#ff8e24", "#ffbe30", "#fff078"];
  const n = colores.length;
  const f = p.limita(fuerza);
  const kHumedo = 1 + 0.28 * p.limita(humedo);
  c.save();
  for (let i = n - 1; i >= 0; i--) {
    const frac = (i + 1) / n;
    const onda = pulso ? 1 + 0.025 * Math.sin(t * 6 - i * 0.9) : 1;
    const rx = Math.max(2, rMax * frac * f * kHumedo * onda);
    const ry = Math.max(2, rx * escalaY);
    const ox = x + estiraDer * frac * f;
    c.globalAlpha = opacidad * (0.48 + 0.1 * (n - i));
    c.fillStyle = colores[i];
    p.ovalo(c, ox, y, rx, ry);
    c.fill();
    c.globalAlpha = opacidad * (0.88 - 0.08 * i);
    c.strokeStyle = i === 0 ? "#fff5b8" : p.oscurece(colores[i], 0.18);
    c.lineWidth = Math.max(3, 8 - i * 0.8);
    p.ovalo(c, ox, y, rx, ry);
    c.stroke();
  }
  c.restore();
}

// ── El coche rojo (lateral, aéreo y cabina de cerca) ───────────────────────

/**
 * Sedán rojo lateral apoyado en (x, suelo) con ancho w.
 */
export function coche(c, x, suelo, w, {
  t = 0,
  mira = 1,
  puerta = 0,
  carga = 0,
  fuego = 0,
  giroRueda = 0,
  faros = 1,
  frenos = 0,
  cabinaAlta = 1,
  dentro = null,
} = {}) {
  const rR = w * 0.095;
  const rxT = -w * 0.30, rxD = w * 0.30;
  const ySill = -rR * 0.96;
  const yBelt = -w * 0.215;
  const yRoof = -w * (0.215 + 0.205 * cabinaAlta);
  const yVentBot = yBelt - w * 0.004;
  const yVentTop = yRoof + w * 0.025;

  const cuerpo = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.49, ySill - w * 0.01);
    g.lineTo(-w * 0.495, yBelt + w * 0.02);
    g.quadraticCurveTo(-w * 0.485, yBelt - w * 0.018, -w * 0.43, yBelt - w * 0.02);
    g.lineTo(-w * 0.34, yBelt - w * 0.02);
    g.lineTo(-w * 0.215, yRoof + w * 0.008);
    g.quadraticCurveTo(-w * 0.195, yRoof, -w * 0.16, yRoof);
    g.lineTo(w * 0.055, yRoof);
    g.quadraticCurveTo(w * 0.095, yRoof, w * 0.12, yRoof + w * 0.012);
    g.lineTo(w * 0.24, yBelt - w * 0.012);
    g.quadraticCurveTo(w * 0.445, yBelt - w * 0.01, w * 0.485, yBelt + w * 0.048);
    g.quadraticCurveTo(w * 0.505, ySill - w * 0.05, w * 0.485, ySill);
    g.lineTo(-w * 0.455, ySill);
    g.quadraticCurveTo(-w * 0.49, ySill, -w * 0.49, ySill - w * 0.01);
    g.closePath();
  };

  const ventanas = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.305, yVentBot);
    g.lineTo(-w * 0.195, yVentTop);
    g.quadraticCurveTo(-w * 0.175, yVentTop - w * 0.006, -w * 0.15, yVentTop - w * 0.006);
    g.lineTo(w * 0.05, yVentTop - w * 0.006);
    g.quadraticCurveTo(w * 0.075, yVentTop - w * 0.006, w * 0.095, yVentTop + w * 0.006);
    g.lineTo(w * 0.205, yVentBot);
    g.closePath();
  };

  c.save();
  c.translate(x, suelo);
  c.scale(mira, 1);

  sombra(c, 0, 4, w * 0.48, rR * 0.32, 0.34);

  if (faros > 0.05) {
    const gf = c.createLinearGradient(w * 0.46, yBelt + w * 0.06, w * 0.98, 12);
    gf.addColorStop(0, `rgba(255,238,150,${0.46 * faros})`);
    gf.addColorStop(1, "rgba(255,238,150,0)");
    c.fillStyle = gf;
    p.poligono(c, [[w * 0.47, yBelt + w * 0.05], [w * 0.98, yBelt - w * 0.02], [w * 0.98, 12], [w * 0.47, -rR * 0.5]]);
    c.fill();
  }

  if (fuego > 0.02) {
    humo(c, w * 0.33, yBelt - w * 0.06, t, { n: 11, escala: w / 560, fuerza: fuego });
    llamas(c, w * 0.34, yBelt - w * 0.01, w * 0.26, w * 0.30, t, { fuerza: fuego, semilla: 3 });
  }

  e.pieza(c, cuerpo, "#24223d", { plano: true, grosor: 7 });
  c.save();
  ventanas(c);
  c.clip();
  c.fillStyle = "#2b2949";
  c.fillRect(-w * 0.4, yRoof - 10, w * 0.7, w * 0.35);
  for (const sx of [-w * 0.17, w * 0.05]) {
    c.fillStyle = "#3f4166";
    p.rectRedondo(c, sx - w * 0.055, yVentBot - w * 0.125, w * 0.085, w * 0.14, 10);
    c.fill();
    p.rectRedondo(c, sx - w * 0.045, yVentBot - w * 0.155, w * 0.06, w * 0.036, 8);
    c.fill();
  }
  c.strokeStyle = "#17172b";
  c.lineWidth = Math.max(5, w * 0.014);
  c.beginPath();
  c.moveTo(w * 0.175, yVentBot);
  c.lineTo(w * 0.125, yVentBot - w * 0.068);
  c.stroke();

  const meta = {
    asientoX: -w * 0.165,
    asientoY: yVentBot + w * 0.02,
    copilotoX: w * 0.065,
    copilotoY: yVentBot + w * 0.02,
    techoY: yRoof,
    ventTop: yVentTop,
    ventBot: yVentBot,
    manillaX: -w * 0.01,
    manillaY: yBelt + w * 0.035,
    marcoPuertaX: w * 0.145,
  };
  if (dentro) dentro(c, meta);
  c.restore();

  if (carga > 0.03) {
    c.save();
    cuerpo(c);
    c.strokeStyle = AZUL_ELEC;
    c.lineWidth = Math.max(12, w * 0.036);
    c.globalAlpha = 0.42 * carga * (0.85 + 0.15 * Math.sin(t * 28));
    c.lineJoin = "round";
    c.stroke();
    c.restore();
  }

  c.save();
  const carroceriaHueca = (g) => {
    cuerpo(g);
    g.moveTo(-w * 0.305, yVentBot);
    g.lineTo(w * 0.205, yVentBot);
    g.lineTo(w * 0.095, yVentTop + w * 0.006);
    g.quadraticCurveTo(w * 0.075, yVentTop - w * 0.006, w * 0.05, yVentTop - w * 0.006);
    g.lineTo(-w * 0.15, yVentTop - w * 0.006);
    g.quadraticCurveTo(-w * 0.175, yVentTop - w * 0.006, -w * 0.195, yVentTop);
    g.closePath();
  };
  c.beginPath();
  carroceriaHueca(c);
  c.lineJoin = "round";
  c.lineWidth = Math.max(10, w * 0.024);
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.fillStyle = ROJO;
  c.fill("evenodd");

  c.save();
  carroceriaHueca(c);
  c.clip("evenodd");
  c.fillStyle = "#b5242b";
  c.fillRect(-w * 0.55, ySill - w * 0.065, w * 1.15, w * 0.08);
  c.fillStyle = ROJO_BRILLO;
  p.rectRedondo(c, -w * 0.44, yBelt + w * 0.002, w * 0.86, w * 0.018, 6);
  c.fill();
  c.restore();

  c.save();
  ventanas(c);
  c.clip();
  c.fillStyle = "rgba(186,232,255,0.22)";
  p.poligono(c, [[-w * 0.24, yVentTop - 4], [-w * 0.16, yVentTop - 4], [-w * 0.22, yVentBot + 4], [-w * 0.30, yVentBot + 4]]);
  c.fill();
  p.poligono(c, [[-w * 0.02, yVentTop - 4], [w * 0.05, yVentTop - 4], [-w * 0.02, yVentBot + 4], [-w * 0.09, yVentBot + 4]]);
  c.fill();
  c.restore();

  c.save();
  ventanas(c);
  c.strokeStyle = e.color.contorno;
  c.lineWidth = Math.max(6, w * 0.012);
  c.stroke();
  c.fillStyle = "#2b2e44";
  c.fillRect(-w * 0.06, yVentTop - 4, w * 0.028, yVentBot - yVentTop + 8);
  c.restore();

  c.strokeStyle = "#8a1b22";
  c.lineWidth = Math.max(3, w * 0.006);
  c.beginPath();
  c.moveTo(-w * 0.046, yVentBot);
  c.lineTo(-w * 0.046, ySill - w * 0.015);
  c.moveTo(w * 0.18, yVentBot);
  c.lineTo(w * 0.165, ySill - w * 0.025);
  c.moveTo(-w * 0.27, yVentBot);
  c.lineTo(-w * 0.245, ySill - w * 0.025);
  c.stroke();

  e.caja(c, -w * 0.015, yBelt + w * 0.032, w * 0.052, w * 0.020, 6, "metal", { plano: true, grosor: 4 });
  e.caja(c, -w * 0.21, yBelt + w * 0.032, w * 0.052, w * 0.020, 6, "metal", { plano: true, grosor: 4 });
  e.pieza(c, (g) => p.ovalo(g, w * 0.195, yBelt - w * 0.016, w * 0.028, w * 0.020), ROJO, { plano: true, grosor: 4 });

  e.caja(c, w * 0.425, ySill - w * 0.048, w * 0.075, w * 0.048, 8, "#30324a", { plano: true, grosor: 5 });
  e.caja(c, -w * 0.505, ySill - w * 0.045, w * 0.072, w * 0.045, 8, "#30324a", { plano: true, grosor: 5 });

  e.pieza(c, (g) => p.rectRedondo(g, w * 0.435, yBelt + w * 0.026, w * 0.056, w * 0.036, 8), faros > 0.1 ? "#fff1a1" : "#cfd9eb", { plano: true, grosor: 4 });
  e.pieza(c, (g) => p.rectRedondo(g, -w * 0.495, yBelt + w * 0.018, w * 0.046, w * 0.042, 7), frenos > 0.2 ? "#ff2b40" : "#ff6b6b", { plano: true, grosor: 4 });

  if (fuego > 0.02) {
    c.save();
    c.translate(w * 0.23, yBelt - w * 0.012);
    c.rotate(-0.34 * p.limita(fuego * 1.4));
    e.caja(c, 0, -w * 0.024, w * 0.255, w * 0.026, 6, "#f04c4c", { plano: true, grosor: 5 });
    c.restore();
  }

  if (puerta > 0.02) {
    const px = w * 0.18, py = yVentBot;
    const dx = w * 0.16 * p.limita(puerta);
    const dy = w * 0.05 * p.limita(puerta);
    e.pieza(c, (g) => p.poligono(g, [
      [px, py],
      [px - dx, py + dy],
      [px - dx - w * 0.02, ySill + dy * 0.8],
      [px, ySill],
    ]), "#c22b32", { plano: true, grosor: 6 });
    c.strokeStyle = e.color.contorno;
    c.lineWidth = Math.max(5, w * 0.012);
    c.beginPath();
    c.moveTo(px, py);
    c.lineTo(px - dx, py - w * 0.145 + dy);
    c.lineTo(px - dx * 0.55, yVentTop + dy * 0.6);
    c.stroke();
  }

  for (const rcx of [rxT, rxD]) {
    c.fillStyle = "#19182b";
    p.circulo(c, rcx, -rR * 0.94, rR * 1.15);
    c.fill();
    e.bola(c, rcx, -rR, rR, "#242438", { plano: true, grosor: Math.max(5, w * 0.011) });
    e.bola(c, rcx, -rR, rR * 0.58, "metal", { plano: true, grosor: 4 });
    c.save();
    c.translate(rcx, -rR);
    c.rotate(giroRueda);
    c.strokeStyle = "#6c7691";
    c.lineWidth = Math.max(4, rR * 0.14);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(a) * rR * 0.5, Math.sin(a) * rR * 0.5);
      c.stroke();
    }
    c.restore();
    e.bola(c, rcx, -rR, rR * 0.16, "#464d68", { plano: true, sinBorde: true });
  }

  if (carga > 0.05) {
    arco(c, -w * 0.22, yRoof, w * 0.09, yRoof, t, { color: AZUL_ELEC, grosor: 9, desv: 16, seg: 7, semilla: 1, opacidad: carga });
    arco(c, w * 0.11, yRoof + 4, w * 0.45, yBelt + 8, t + 0.15, { color: AZUL_ELEC, grosor: 9, desv: 18, seg: 6, semilla: 2, opacidad: carga });
    arco(c, -w * 0.46, yBelt + 20, -w * 0.05, ySill - 8, t + 0.32, { color: AZUL_ELEC, grosor: 8, desv: 16, seg: 6, semilla: 3, opacidad: carga });
    arco(c, w * 0.02, yBelt + 18, w * 0.42, ySill - 6, t + 0.48, { color: AZUL_ELEC, grosor: 8, desv: 15, seg: 6, semilla: 4, opacidad: carga });
  }

  c.restore();
  c.restore();

  return {
    techo: [x - mira * w * 0.04, suelo + yRoof],
    capo: [x + mira * w * 0.34, suelo + yBelt],
    manilla: [x + mira * w * 0.01, suelo + yBelt + w * 0.04],
    puertaMarco: [x + mira * w * 0.17, suelo + yBelt - w * 0.06],
    ruedaDel: [x + mira * rxD, suelo],
    ruedaTras: [x + mira * rxT, suelo],
  };
}

/**
 * Vista aérea del sedán rojo (o de referencia semitransparente para medir 3 coches en escena 7).
 */
export function cocheArriba(c, x, y, largo, {
  ang = 0,
  color = ROJO,
  fantasma = false,
  carga = 0,
  t = 0,
} = {}) {
  const L = largo, A = largo * 0.47;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  if (fantasma) {
    c.globalAlpha = 0.72;
    c.setLineDash([14, 10]);
    c.strokeStyle = "#eef6ff";
    c.fillStyle = "rgba(215,235,255,0.22)";
    c.lineWidth = 6;
    p.rectRedondo(c, -L / 2, -A / 2, L, A, A * 0.28);
    c.fill();
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = "rgba(255,255,255,0.55)";
    c.lineWidth = 4;
    p.rectRedondo(c, -L * 0.26, -A * 0.38, L * 0.48, A * 0.76, A * 0.16);
    c.stroke();
    c.restore();
    return;
  }

  c.fillStyle = "rgba(18,16,38,0.34)";
  p.rectRedondo(c, -L / 2 + 8, -A / 2 + 12, L, A, A * 0.28);
  c.fill();

  if (carga > 0.03) {
    c.strokeStyle = AZUL_ELEC;
    c.lineWidth = 18;
    c.globalAlpha = 0.55 * carga * (0.85 + 0.15 * Math.sin(t * 25));
    p.rectRedondo(c, -L / 2, -A / 2, L, A, A * 0.28);
    c.stroke();
    c.globalAlpha = 1;
  }

  e.caja(c, L * 0.12, -A * 0.56, L * 0.08, A * 0.16, 6, color, { plano: true, grosor: 4 });
  e.caja(c, L * 0.12, A * 0.40, L * 0.08, A * 0.16, 6, color, { plano: true, grosor: 4 });
  e.caja(c, -L / 2, -A / 2, L, A, A * 0.28, color, { grosor: 6 });

  e.pieza(c, (g) => p.poligonoRedondo(g, [
    [L * 0.11, -A * 0.38], [L * 0.25, -A * 0.40], [L * 0.25, A * 0.40], [L * 0.11, A * 0.38],
  ], 8), "#2c344f", { plano: true, grosor: 4 });
  e.pieza(c, (g) => p.poligonoRedondo(g, [
    [-L * 0.29, -A * 0.36], [-L * 0.19, -A * 0.38], [-L * 0.19, A * 0.38], [-L * 0.29, A * 0.36],
  ], 8), "#2c344f", { plano: true, grosor: 4 });

  e.caja(c, -L * 0.19, -A * 0.37, L * 0.31, A * 0.74, 14, p.aclara(color, 0.08), { plano: true, grosor: 4 });
  c.fillStyle = "rgba(255,255,255,0.22)";
  p.rectRedondo(c, -L * 0.14, -A * 0.26, L * 0.22, A * 0.18, 8);
  c.fill();

  e.caja(c, L * 0.44, -A * 0.38, L * 0.055, A * 0.22, 6, "#fff2a8", { plano: true, sinBorde: true });
  e.caja(c, L * 0.44, A * 0.16, L * 0.055, A * 0.22, 6, "#fff2a8", { plano: true, sinBorde: true });
  e.caja(c, -L * 0.495, -A * 0.38, L * 0.04, A * 0.22, 5, "#ff2e44", { plano: true, sinBorde: true });
  e.caja(c, -L * 0.495, A * 0.16, L * 0.04, A * 0.22, 5, "#ff2e44", { plano: true, sinBorde: true });
  c.restore();
}

/**
 * Primer plano del interior o puerta del coche rojo (inconfundiblemente un coche: techo curvo,
 * parabrisas inclinado, ruedas visibles en modo puerta, salpicadero, volante, cinturón y altavoz en interior).
 */
export function cabinaCerca(c, t, {
  carga = 0,
  modo = "interior",
  puertaAbierta = 0,
  dentro = () => {},
  delante = () => {},
  lluvia = 0.75,
} = {}) {
  if (modo === "puerta") {
    carreteraTormenta(c, t, { horizonte: 1000, flash: carga * 0.5, flashColor: AZUL_ELEC, conFarola: false, desplaza: 90 });
  } else {
    carreteraTormenta(c, t, { horizonte: 890, flash: carga * 0.48, flashColor: AZUL_ELEC, desplaza: -120 });
  }

  if (modo === "interior") {
    // Ventanilla trapezoidal real de coche (inclinada delante en el pilar A)
    const ventana = (g, nuevo = true) => {
      if (nuevo) g.beginPath();
      g.moveTo(118, 1185);
      g.lineTo(158, 668);
      g.quadraticCurveTo(166, 622, 214, 622);
      g.lineTo(745, 622);
      g.quadraticCurveTo(790, 622, 818, 668);
      g.lineTo(960, 1140);
      g.quadraticCurveTo(968, 1185, 922, 1185);
      g.closePath();
    };

    // Revestimiento oscuro interior detrás de la ventana
    c.save();
    c.fillStyle = "#262542";
    c.beginPath();
    c.rect(-100, 500, 1280, 1450);
    ventana(c, false);
    c.fill("evenodd");
    c.restore();

    // Gotas y reflejo en el cristal
    if (lluvia > 0.05) {
      c.save();
      ventana(c);
      c.clip();
      c.strokeStyle = "rgba(215,235,255,0.28)";
      c.lineWidth = 4;
      c.lineCap = "round";
      for (let i = 0; i < 16; i++) {
        const gx = 155 + (i * 52) % 780;
        const gy = 600 + ((t * 210 + i * 97) % 620);
        c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 8, gy + 44); c.stroke();
      }
      c.fillStyle = "rgba(180,224,255,0.11)";
      p.poligono(c, [[230, 610], [420, 610], [260, 1200], [120, 1200]]);
      c.fill();
      c.restore();
    }

    // Asiento y cinturón diagonal del conductor
    e.caja(c, 225, 940, 290, 320, 48, "#3e4268", { grosor: 7 });
    e.caja(c, 260, 790, 210, 152, 46, "#494d78", { grosor: 7 });
    c.save();
    c.strokeStyle = "#1f1d38";
    c.lineWidth = 34;
    c.lineCap = "round";
    c.beginPath(); c.moveTo(195, 760); c.lineTo(520, 1210); c.stroke();
    c.strokeStyle = "#484d6e";
    c.lineWidth = 20;
    c.beginPath(); c.moveTo(195, 760); c.lineTo(520, 1210); c.stroke();
    c.restore();

    // Persona sentada dentro
    dentro(c);

    // Chapa roja curva de la puerta y pilares A/B recortados
    c.save();
    c.beginPath();
    c.moveTo(-60, 540);
    c.lineTo(790, 540);
    c.quadraticCurveTo(910, 550, 1140, 1140);
    c.lineTo(1140, 1660);
    c.lineTo(-60, 1660);
    c.closePath();
    ventana(c, false);
    c.fillStyle = ROJO;
    c.fill("evenodd");
    c.restore();

    // Brillo sutil del techo metálico rojo
    c.save();
    c.fillStyle = ROJO_BRILLO;
    p.rectRedondo(c, 80, 562, 690, 24, 12);
    c.fill();
    c.restore();

    // Borde interior de la ventana (enciende en azul eléctrico si hay carga)
    c.save();
    ventana(c);
    c.lineJoin = "round";
    c.strokeStyle = carga > 0.05 ? AZUL_ELEC : e.color.contorno;
    c.lineWidth = carga > 0.05 ? 28 : 20;
    c.stroke();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 8;
    c.stroke();
    c.restore();

    // Retrovisor exterior rojo asomando por la esquina delantera
    e.pieza(c, (g) => p.ovalo(g, 922, 1085, 62, 42), ROJO, { grosor: 6 });

    // Salpicadero, cuadro de mandos y panel interior de puerta
    e.caja(c, -40, 1185, 1160, 560, 28, "#2d304f", { grosor: 8 });
    e.caja(c, 55, 1245, 975, 76, 26, "#43476e", { plano: true, grosor: 6 }); // apoyabrazos
    // Altavoz circular en la puerta
    e.bola(c, 480, 1410, 92, "#22243d", { plano: true, grosor: 6 });
    e.bola(c, 480, 1410, 62, "#353959", { plano: true, grosor: 4 });
    // Botones de elevalunas
    e.caja(c, 315, 1264, 96, 34, 9, "#242740", { plano: true, grosor: 4 });
    // Manilla / pestillo metálico grande en x 740, y 1215
    e.caja(c, 670, 1182, 175, 68, 18, "metal", { grosor: 6 });
    e.caja(c, 696, 1198, 122, 36, 10, carga > 0.05 ? AZUL_ELEC : "#e4ecfa", { plano: true, grosor: 4 });
    // Volante a la izquierda
    c.save();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 36;
    c.beginPath(); c.arc(200, 1275, 165, Math.PI * 1.12, Math.PI * 1.94); c.stroke();
    c.strokeStyle = "#464b70";
    c.lineWidth = 22;
    c.beginPath(); c.arc(200, 1275, 165, Math.PI * 1.12, Math.PI * 1.94); c.stroke();
    c.restore();

    if (carga > 0.05) {
      arco(c, 160, 628, 795, 628, t, { color: AZUL_ELEC, grosor: 11, desv: 18, seg: 9, semilla: 11, opacidad: carga });
      arco(c, 805, 650, 946, 1165, t + 0.12, { color: AZUL_ELEC, grosor: 10, desv: 16, seg: 7, semilla: 12, opacidad: carga });
      arco(c, 675, 1216, 946, 1180, t + 0.28, { color: AZUL_ELEC, grosor: 10, desv: 18, seg: 6, semilla: 13, opacidad: carga });
      arco(c, 125, 1180, 675, 1216, t + 0.44, { color: AZUL_ELEC, grosor: 10, desv: 18, seg: 7, semilla: 14, opacidad: carga });
    }
    delante(c);
  } else {
    // MODO "puerta" (escena 2): coche rojo real curvo en plano medio corto con rueda visible,
    // techo inclinado, pilar C, asiento/volante y puerta de coche abierta con espejo retrovisor.
    sombra(c, 340, 1485, 520, 52, 0.36);

    // Silueta completa curva del sedán rojo (trasera y techo extending off-left, capó hacia right)
    const silueta = (g) => {
      g.beginPath();
      g.moveTo(-190, 1380);
      g.lineTo(-190, 740);
      g.quadraticCurveTo(-80, 610, 95, 585);
      g.lineTo(665, 585);
      g.quadraticCurveTo(755, 590, 825, 675);
      g.lineTo(960, 935);
      g.quadraticCurveTo(1065, 950, 1090, 1080);
      g.lineTo(1090, 1385);
      g.lineTo(-190, 1385);
      g.closePath();
    };
    e.pieza(c, silueta, ROJO, { grosor: 9 });

    // Brillo de techo y moldura lateral del coche
    c.save();
    silueta(c);
    c.clip();
    c.fillStyle = "#b5242b";
    c.fillRect(-200, 1255, 1350, 160);
    c.fillStyle = ROJO_BRILLO;
    p.rectRedondo(c, 40, 608, 665, 22, 11);
    c.fill();
    p.rectRedondo(c, -180, 945, 1300, 22, 10);
    c.fill();
    c.restore();

    // Ventanilla trasera izquierda (hace que se lea inmediatamente como coche)
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [-100, 935], [-100, 705], [125, 675], [125, 935],
    ], 18), "#2c344f", { plano: true, grosor: 7 });
    c.fillStyle = "rgba(186,232,255,0.22)";
    p.poligono(c, [[-60, 695], [30, 685], [-15, 935], [-95, 935]]);
    c.fill();

    // Faro / morro del coche a la derecha (detrás de la puerta abierta)
    e.pieza(c, (g) => p.rectRedondo(g, 995, 975, 95, 76, 16), "#fff1a1", { plano: true, grosor: 6 });

    // Interior oscuro del habitáculo (hueco real de puerta de coche: curvado arriba)
    const huecoPuerta = (g) => {
      g.beginPath();
      g.moveTo(165, 1355);
      g.lineTo(165, 700);
      g.quadraticCurveTo(175, 662, 220, 662);
      g.lineTo(635, 662);
      g.quadraticCurveTo(685, 662, 705, 710);
      g.lineTo(790, 955);
      g.lineTo(735, 1355);
      g.closePath();
    };
    e.pieza(c, huecoPuerta, "#23223b", { plano: true, grosor: 8 });
    // Respaldo, reposacabezas y volante visible dentro
    e.caja(c, 195, 965, 195, 315, 38, "#3e4268", { plano: true, grosor: 6 });
    e.caja(c, 220, 825, 145, 128, 36, "#4d527d", { plano: true, grosor: 6 });
    c.strokeStyle = "#161629";
    c.lineWidth = 24;
    c.beginPath(); c.arc(625, 1135, 92, Math.PI * 0.9, Math.PI * 1.75); c.stroke();
    c.strokeStyle = "#484d6f";
    c.lineWidth = 12;
    c.beginPath(); c.arc(625, 1135, 92, Math.PI * 0.9, Math.PI * 1.75); c.stroke();

    // Estribo inferior metálico en el umbral de la puerta
    e.caja(c, 175, 1325, 555, 42, 10, "#9aa5be", { plano: true, grosor: 5 });

    // Persona asomándose desde el asiento hacia la carretera
    dentro(c);

    // Rueda trasera y borde de rueda delantera apoyadas en el asfalto
    for (const [rcx, rr] of [[75, 152], [935, 148]]) {
      c.fillStyle = "#17162a";
      p.circulo(c, rcx, 1352, rr * 1.13);
      c.fill();
      e.bola(c, rcx, 1352, rr, "#252538", { plano: true, grosor: 8 });
      e.bola(c, rcx, 1352, rr * 0.56, "metal", { plano: true, grosor: 5 });
      c.strokeStyle = "#6c7691";
      c.lineWidth = 12;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        c.beginPath();
        c.moveTo(rcx, 1352);
        c.lineTo(rcx + Math.cos(a) * rr * 0.48, 1352 + Math.sin(a) * rr * 0.48);
        c.stroke();
      }
      e.bola(c, rcx, 1352, rr * 0.16, "#464d68", { plano: true, sinBorde: true });
    }

    // Puerta de coche real abierta en perspectiva (con cristal inclinado, manilla y retrovisor)
    const abre = p.limita(puertaAbierta);
    c.save();
    c.translate(718, 668);
    const dw = 185 + 75 * abre;
    // Forma de la puerta (marco inclinado arriba + chapa curva abajo)
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(0, 295);
      g.lineTo(15, 0);
      g.quadraticCurveTo(18, -32, 65, -26);
      g.lineTo(dw * 0.72, -10);
      g.lineTo(dw, 295);
      g.lineTo(dw * 0.96, 685);
      g.quadraticCurveTo(dw * 0.94, 718, dw * 0.80, 718);
      g.lineTo(24, 688);
      g.closePath();
    }, "#cc2e36", { grosor: 8 });
    // Ventanilla inclinada de la puerta abierta
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [34, 24], [dw * 0.65, 22], [dw * 0.86, 275], [26, 275],
    ], 14), "#678eb0", { plano: true, grosor: 6 });
    c.fillStyle = "rgba(220,242,255,0.28)";
    p.poligono(c, [[52, 26], [108, 25], [64, 272], [28, 272]]);
    c.fill();
    // Apoyabrazos interior / moldura
    e.caja(c, 32, 345, dw * 0.72, 40, 14, "#9e1f27", { plano: true, grosor: 4 });
    // Retrovisor exterior de la puerta
    e.pieza(c, (g) => p.ovalo(g, 18, 280, 48, 32), ROJO, { grosor: 6 });
    // Manilla plateada
    e.caja(c, dw * 0.48, 415, 68, 24, 8, "metal", { plano: true, grosor: 4 });
    c.restore();

    delante(c);
  }
}

// ── Accesorios de historia ─────────────────────────────────────────────────

/**
 * Enchufe doméstico estadounidense de 120 V (placa blanca + dos tomas triples).
 */
export function enchufe120(c, x, y, alto, { opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  const w = alto * 0.68;
  e.objeto(c, (c) => {
    e.caja(c, x - w / 2, y - alto / 2, w, alto, w * 0.14, "#ffffff", { grosor: 6 });
    e.bola(c, x, y, Math.max(3, w * 0.045), "#b6bfd1", { plano: true, grosor: 2 });
    for (const dy of [-alto * 0.23, alto * 0.23]) {
      const sy = y + dy, sw = w * 0.62, sh = alto * 0.34;
      e.caja(c, x - sw / 2, sy - sh / 2, sw, sh, sw * 0.18, "#f0f3f8", { plano: true, grosor: 3 });
      c.fillStyle = "#222436";
      p.rectRedondo(c, x - sw * 0.26, sy - sh * 0.30, sw * 0.12, sh * 0.34, 2);
      c.fill();
      p.rectRedondo(c, x + sw * 0.14, sy - sh * 0.27, sw * 0.11, sh * 0.28, 2);
      c.fill();
      p.circulo(c, x, sy + sh * 0.22, Math.max(2, sw * 0.09));
      c.fill();
    }
  }, { opacidad });
}

/**
 * Teléfono inteligente grande mostrando 911 (escena 9).
 */
export function telefono911(c, x, y, w, { giro = 0, t = 0, ondas = false, opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  const h = w * 1.92;
  c.save();
  c.translate(x, y);
  c.rotate(giro);
  e.objeto(c, (c) => {
    e.caja(c, -w / 2, -h / 2, w, h, w * 0.16, "#252842", { grosor: 7 });
    e.caja(c, -w * 0.43, -h * 0.44, w * 0.86, h * 0.84, w * 0.09, "#eef6ff", { plano: true, grosor: 4 });
    e.caja(c, -w * 0.18, -h * 0.42, w * 0.36, w * 0.075, w * 0.038, "#252842", { plano: true, sinBorde: true });
    e.caja(c, -w * 0.30, -h * 0.31, w * 0.60, h * 0.08, 12, "#e8453c", { plano: true, sinBorde: true });
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", Math.round(w * 0.15));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("CALL", 0, -h * 0.268);
    c.fillStyle = e.color.contorno;
    c.font = e.letra("fuerte", Math.round(w * 0.38));
    c.fillText("911", 0, -h * 0.03);
    const rBtn = w * 0.16 * (1 + 0.05 * Math.sin(t * 10));
    e.bola(c, 0, h * 0.25, rBtn, "bien", { plano: true, grosor: 4 });
    c.strokeStyle = "#ffffff";
    c.lineWidth = Math.max(4, w * 0.036);
    c.lineCap = "round";
    c.beginPath();
    c.arc(0, h * 0.26, rBtn * 0.44, Math.PI * 1.15, Math.PI * 1.85);
    c.stroke();
  }, { opacidad });
  c.restore();
  if (ondas) {
    e.ondas(c, x + w * 0.55, y - h * 0.30, t, { n: 3, r0: 26, paso: 34, ang: -0.55, abre: 1.35, papel: "claro", grosor: 10 });
  }
}

/**
 * Cronómetro grande con sector rojo que avanza (escena 11).
 */
export function cronometro(c, x, y, r, { progreso = 0, etiqueta = "SEC", alarma = 0, t = 0, escala = 1 } = {}) {
  if (escala <= 0.01) return;
  const tiembla = alarma > 0.1 ? 8 * alarma * Math.sin(t * 68) : 0;
  c.save();
  c.translate(x + tiembla, y);
  c.scale(escala, escala);
  e.objeto(c, (c) => {
    e.caja(c, -r * 0.20, -r - r * 0.30, r * 0.40, r * 0.26, 8, "metal", { grosor: 5 });
    c.save();
    c.rotate(0.68);
    e.caja(c, -r * 0.11, -r - r * 0.24, r * 0.22, r * 0.20, 6, "metal", { grosor: 4 });
    c.restore();
    e.bola(c, 0, 0, r * 1.07, alarma > 0.25 ? "secundario" : "metal", { grosor: 7 });
    e.bola(c, 0, 0, r * 0.92, alarma > 0.25 ? "#fff1cc" : "claro", { plano: true, grosor: 5 });
    const angFin = -Math.PI / 2 + p.limita(progreso) * Math.PI * 2;
    c.fillStyle = alarma > 0.25 ? "rgba(255,64,56,0.52)" : "rgba(255,152,56,0.36)";
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, r * 0.80, -Math.PI / 2, angFin);
    c.closePath();
    c.fill();
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.lineWidth = i % 3 ? 5 : 9;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
      c.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84);
      c.stroke();
    }
    c.fillStyle = e.color.contorno;
    c.font = e.letra("fuerte", Math.round(r * 0.29));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(etiqueta, 0, r * 0.34);
    c.strokeStyle = "#ff3b4e";
    c.lineWidth = Math.max(6, r * 0.08);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(angFin) * r * 0.68, Math.sin(angFin) * r * 0.68);
    c.stroke();
    e.bola(c, 0, 0, r * 0.11, "oscuro", { plano: true, sinBorde: true });
  });
  c.restore();
}

/**
 * Gran equis roja con borde grueso de estilo viva (escena 2).
 */
export function equisRoja(c, x, y, tam, { escala = 1 } = {}) {
  if (escala <= 0.01) return;
  const s = tam * 0.42;
  c.save();
  c.translate(x, y);
  c.scale(escala, escala);
  c.lineCap = "round";
  const trazar = () => {
    c.beginPath();
    c.moveTo(-s, -s); c.lineTo(s, s);
    c.moveTo(s, -s); c.lineTo(-s, s);
  };
  trazar();
  c.strokeStyle = e.color.contorno;
  c.lineWidth = tam * 0.26;
  c.stroke();
  trazar();
  c.strokeStyle = "#ff3b4e";
  c.lineWidth = tam * 0.18;
  c.stroke();
  c.restore();
}

/**
 * Signo de interrogación amarillo gigante (escena 3).
 */
export function interrogacion(c, x, y, tam, { escala = 1 } = {}) {
  if (escala <= 0.01) return;
  c.save();
  c.translate(x, y);
  c.scale(escala, escala);
  c.font = e.letra("fuerte", tam);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.lineWidth = Math.max(16, tam * 0.16);
  c.strokeStyle = e.color.contorno;
  c.strokeText("?", 0, 0);
  c.fillStyle = e.color.acento;
  c.fillText("?", 0, 0);
  c.restore();
}

/**
 * Cartel de mano amarillo/blanco con el texto WAIT (escena 13).
 */
export function cartelWait(c, x, y, w, { giro = 0, texto = "WAIT", escala = 1 } = {}) {
  if (escala <= 0.01) return;
  const h = w * 0.52;
  c.save();
  c.translate(x, y);
  c.rotate(giro);
  c.scale(escala, escala);
  e.objeto(c, (c) => {
    e.caja(c, -w * 0.05, h * 0.42, w * 0.10, h * 0.65, 8, "#8c5a3c", { grosor: 5 });
    e.caja(c, -w / 2, -h / 2, w, h, h * 0.22, "acento", { grosor: 7 });
    e.caja(c, -w * 0.43, -h * 0.37, w * 0.86, h * 0.74, h * 0.15, "claro", { plano: true, grosor: 4 });
    c.fillStyle = e.color.contorno;
    c.font = e.letra("fuerte", Math.round(h * 0.52));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(texto, 0, h * 0.04);
  });
  c.restore();
}

/**
 * Corazón grande rojo que late y se detiene con grieta (escena 8).
 */
export function corazonPulso(c, x, y, tam, { parado = 0, t = 0, escala = 1 } = {}) {
  if (escala <= 0.01) return;
  const k = p.limita(parado);
  const latido = (1 - k) * (0.09 * Math.max(0, Math.sin(t * 9.5)) ** 3 + 0.04 * Math.max(0, Math.sin(t * 9.5 - 0.55)) ** 3);
  const col = p.mezclaColor("#ff3b4e", "#9c7c88", k * 0.65);
  c.save();
  c.translate(x, y);
  c.scale(escala * (1 + latido), escala * (1 + latido));
  e.objeto(c, (c) => {
    e.pieza(c, (g) => p.corazon(g, 0, 0, tam), col, { grosor: 8 });
    c.fillStyle = `rgba(255,255,255,${0.42 * (1 - 0.6 * k)})`;
    p.ovalo(c, -tam * 0.2, -tam * 0.2, tam * 0.11, tam * 0.06, -0.6);
    c.fill();
    if (k < 0.7) {
      c.strokeStyle = "#ffffff";
      c.lineWidth = Math.max(5, tam * 0.045);
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(-tam * 0.34, 0);
      c.lineTo(-tam * 0.16, 0);
      c.lineTo(-tam * 0.07, -tam * 0.18 * (1 - k));
      c.lineTo(tam * 0.05, tam * 0.19 * (1 - k));
      c.lineTo(tam * 0.14, 0);
      c.lineTo(tam * 0.34, 0);
      c.stroke();
    } else {
      c.strokeStyle = e.color.contorno;
      c.lineWidth = Math.max(6, tam * 0.05);
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(tam * 0.04, -tam * 0.24);
      c.lineTo(-tam * 0.08, -tam * 0.04);
      c.lineTo(tam * 0.09, tam * 0.06);
      c.lineTo(-tam * 0.02, tam * 0.30);
      c.stroke();
      c.strokeStyle = "#ffe24a";
      c.lineWidth = Math.max(3, tam * 0.022);
      c.stroke();
    }
  });
  c.restore();
}
