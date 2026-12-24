// Lo compartido del vídeo «Why the ugly guy gets more dates than you»:
// personajes, sitios nocturnos/interiores y objetos principales con sus piezas y estados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ── Personajes (siempre con la misma ropa) ─────────────────────────────────────
export const BRUNO = {
  ...p.GENTE.bruno,
  ropa: "#2c3e6b",
  franja: "#7692e8",
  pantalon: "#1f1b3d",
  zapatos: "#181628",
};
export const TEO = {
  gafas: true,
  ...p.GENTE.teo,
  ropa: "#17b3a3",
  franja: "#e8f8f5",
  pantalon: "#3b3f63",
  zapatos: "#ffc83d",
};
export const NORA = { ...p.GENTE.nora };
export const IRIS = { ...p.GENTE.iris };
export const SAMIR = { ...p.GENTE.samir };
export const LOLA = { ...p.GENTE.lola };

// Alturas de suelo de referencia en pantalla (1080 × 1920).
export const SUELO_EXT = 1650;
export const SUELO_CLUB = 1650;

// Geometría de la puerta en fachadaClub. (x, y) = centro de la base de la puerta.
export const PUERTA = { x: 255, y: 1525, w: 280, h: 615 };
export const VENTANA_CLUB = { x: 465, y: 890, w: 550, h: 560 };

const AZ_CLUB = p.azar("club-luces");
const ESTRELLAS = Array.from({ length: 32 }, () => ({
  x: AZ_CLUB.entre(-180, 1280),
  y: AZ_CLUB.entre(40, 520),
  r: AZ_CLUB.entre(2.2, 5.2),
  f: AZ_CLUB.entre(0, 6.28),
}));
const BOTELLAS = Array.from({ length: 18 }, (_, i) => ({
  fila: Math.floor(i / 9),
  idx: i % 9,
  color: ["#ffb703", "#2ec4b6", "#ff5c8a", "#9b5de5", "#fb8500", "#4cc9f0"][i % 6],
  h: AZ_CLUB.entre(82, 130),
  w: AZ_CLUB.entre(30, 44),
  cuello: AZ_CLUB.entre(0.28, 0.42),
}));

// Sombra de contacto en el suelo: (x, y) = centro de apoyo, rx = semiancho.
export function sombra(c, x, y, rx, op = 0.28) {
  const r = Math.max(0.5, rx);
  c.save();
  c.fillStyle = p.alfa("#120d26", op);
  p.ovalo(c, x, y, r, r * 0.16);
  c.fill();
  c.restore();
}

// Estrella de 4 puntas (destello): (x, y) = centro, r = radio punta larga.
export function destello(c, x, y, r, color = "#fff6b8", giro = 0) {
  if (r <= 1) return;
  c.save();
  c.translate(x, y);
  c.rotate(giro);
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = color;
  c.fill();
  c.restore();
}

// Resalta la mandíbula afilada de Bruno con un trazo sutil y un destello junto a la barbilla.
// r = resultado devuelto por p.persona(...). fuerza: 0 a 1.
export function brilloMandibula(c, r, t, fuerza = 1) {
  if (!r || fuerza <= 0.02) return;
  const cx = r.cabeza[0], cy = r.cabeza[1], rad = r.radio || 120;
  c.save();
  c.globalAlpha *= Math.min(1, fuerza);
  c.strokeStyle = "#fff8d6";
  c.lineWidth = Math.max(4, rad * 0.05);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(cx + rad * 0.18, cy + rad * 0.72);
  c.lineTo(cx + rad * 0.56, cy + rad * 0.56);
  c.lineTo(cx + rad * 0.76, cy + rad * 0.22);
  c.stroke();
  const s = (0.72 + 0.28 * Math.sin(t * 9)) * rad * 0.34 * fuerza;
  destello(c, cx + rad * 0.62, cy + rad * 0.52, s, "#ffffff", t * 0.9);
  destello(c, cx - rad * 0.42, cy + rad * 0.48, s * 0.45, "#ffe47a", -t * 1.1);
  c.restore();
}

// Silueta de persona bailando para fondos lejanos del club.
// (x, y) = base de pies, h = alto total, color = tono relleno, fase = desfase animación.
export function siluetaBaile(c, x, y, h, color, t, fase = 0) {
  const b = Math.sin(t * 5.2 + fase), sway = Math.sin(t * 2.6 + fase) * h * 0.06;
  const cabR = h * 0.14;
  c.save();
  c.fillStyle = color;
  // Cabeza
  p.circulo(c, x + sway, y - h + cabR, cabR);
  c.fill();
  // Torso
  p.rectRedondo(c, x - h * 0.14 + sway * 0.6, y - h * 0.72 + b * 6, h * 0.28, h * 0.36, h * 0.09);
  c.fill();
  // Brazos
  c.strokeStyle = color;
  c.lineWidth = Math.max(4, h * 0.075);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x - h * 0.12 + sway * 0.6, y - h * 0.66 + b * 6);
  c.lineTo(x - h * 0.3 + sway, y - h * (0.8 + 0.12 * b));
  c.moveTo(x + h * 0.12 + sway * 0.6, y - h * 0.66 + b * 6);
  c.lineTo(x + h * 0.3 + sway, y - h * (0.72 - 0.14 * b));
  // Piernas
  c.moveTo(x - h * 0.07, y - h * 0.38);
  c.lineTo(x - h * 0.12 - sway * 0.3, y);
  c.moveTo(x + h * 0.07, y - h * 0.38);
  c.lineTo(x + h * 0.12 - sway * 0.3, y);
  c.stroke();
  c.restore();
}

// Poste dorado y cordón de terciopelo rojo delante de un club.
// x0, x1 = posiciones X de los postes, y = base en el suelo, h = alto del poste.
export function posteCordon(c, x0, x1, y, h = 230) {
  const topY = y - h;
  c.save();
  // Cordón curvo detrás de las cabezas metálicas
  const curva = (g) => {
    g.beginPath();
    g.moveTo(x0, topY + 26);
    g.quadraticCurveTo((x0 + x1) / 2, topY + 115, x1, topY + 26);
  };
  e.trazo(c, curva, { papel: "#1f1b3d", grosor: 30 });
  e.trazo(c, curva, { papel: "#c92a42", grosor: 18 });
  c.strokeStyle = "#f26b7a";
  c.lineWidth = 4;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x0 + 8, topY + 22);
  c.quadraticCurveTo((x0 + x1) / 2, topY + 106, x1 - 8, topY + 22);
  c.stroke();
  // Postes
  for (const x of [x0, x1]) {
    sombra(c, x, y + 6, 46, 0.3);
    e.objeto(c, (c) => {
      e.pieza(c, (g) => p.poligonoRedondo(g, [[x - 36, y], [x + 36, y], [x + 22, y - 28], [x - 22, y - 28]], 8), "#e6b44c", { grosor: 6 });
      e.caja(c, x - 11, topY + 14, 22, h - 40, 8, "#f2c65a", { grosor: 6 });
      e.bola(c, x, topY + 8, 22, "#ffd972", { grosor: 6 });
    });
  }
  c.restore();
}

// ── Sitio 1: Fachada exterior del club nocturno ───────────────────────────────
// neon: 0..1 brillo del rótulo. puertaAbierta: 0..1 apertura.
// ventanaPinta(c): callback que dibuja dentro de VENTANA_CLUB entre el fondo interior y el cristal.
// puertaPinta(c): callback que dibuja dentro del hueco de la puerta cuando se abre.
export function fachadaClub(c, t, { neon = 1, puertaAbierta = 0, ventanaPinta, puertaPinta, luces = 1, cordon = true } = {}) {
  // Cielo nocturno y estrellas
  e.cielo(c, { tiempo: "noche", t, viento: 0.15, nubes: true });
  for (const s of ESTRELLAS) {
    const a = 0.5 + 0.5 * Math.sin(t * 2.5 + s.f);
    c.fillStyle = p.alfa("#fff7e0", a);
    p.circulo(c, s.x, s.y, s.r);
    c.fill();
  }
  // Edificios vecinos lejanos
  for (const [bx, by, bw, bh, col] of [
    [-260, 480, 310, 1080, "#1d1a3d"],
    [980, 420, 360, 1140, "#1c193b"],
  ]) {
    c.fillStyle = col;
    c.fillRect(bx, by, bw, bh);
    c.fillStyle = p.alfa("#ffc857", 0.35);
    for (let r = 0; r < 6; r++) {
      for (let k = 0; k < 2; k++) {
        if ((r + k) % 3 !== 0) c.fillRect(bx + 44 + k * 110, by + 110 + r * 115, 58, 66);
      }
    }
  }
  // Fachada principal de ladrillo oscuro
  c.fillStyle = "#332245";
  c.fillRect(30, 520, 1030, 1020);
  // Hileras de ladrillo discretas
  for (let row = 0; row < 20; row++) {
    const ry = 540 + row * 48;
    const off = (row % 2) * 44;
    c.fillStyle = row % 2 ? "#3b284f" : "#2d1e3d";
    for (let col = 0; col < 13; col++) {
      c.fillRect(38 + col * 86 + off - 20, ry, 76, 38);
    }
  }
  // Pilastras y cornisa art déco
  e.caja(c, 16, 510, 1058, 42, 10, "#4a3360");
  e.caja(c, 22, 548, 1046, 18, 6, "#d4a64a", { plano: true, grosor: 5 });
  for (const px of [30, 425, 1028]) {
    c.fillStyle = "#261836";
    c.fillRect(px, 560, 34, 965);
    c.fillStyle = "#d4a64a";
    c.fillRect(px + 12, 580, 10, 920);
  }
  // Resplandor del neón sobre el ladrillo
  if (neon > 0) {
    const g = c.createRadialGradient(540, 660, 30, 540, 660, 430);
    g.addColorStop(0, p.alfa("#ff4d9e", 0.42 * neon));
    g.addColorStop(0.55, p.alfa("#4cc9f0", 0.2 * neon));
    g.addColorStop(1, p.alfa("#332245", 0));
    c.fillStyle = g;
    c.fillRect(20, 520, 1040, 480);
  }
  // Cartel luminoso «THE CLUB» (bajo la franja de subtítulos y 330-510)
  const parp = 0.9 + 0.1 * Math.sin(t * 7.5);
  e.objeto(c, (c) => {
    e.caja(c, 150, 585, 780, 134, 24, "#1e1633", { grosor: 8 });
    c.save();
    p.rectRedondo(c, 168, 603, 744, 98, 16);
    c.lineWidth = 7;
    c.strokeStyle = p.alfa("#4cc9f0", 0.4 + 0.6 * neon * parp);
    c.stroke();
    c.font = e.letra("fuerte", 78);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = p.alfa("#ff4d9e", 0.3 + 0.7 * neon * parp);
    c.fillText("THE CLUB", 540, 656);
    c.lineWidth = 4;
    c.strokeStyle = p.alfa("#ffd4ec", neon * parp);
    c.strokeText("THE CLUB", 540, 656);
    c.restore();
  });
  // Toldo sobre la puerta y ventana
  const tY = 755;
  e.objeto(c, (c) => {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(58, tY);
      g.lineTo(1022, tY);
      g.lineTo(1048, tY + 95);
      g.lineTo(32, tY + 95);
      g.closePath();
    }, "#8f2247", { grosor: 7 });
    c.save();
    p.poligono(c, [[58, tY], [1022, tY], [1048, tY + 95], [32, tY + 95]]);
    c.clip();
    c.fillStyle = "#4d1430";
    for (let i = 0; i < 12; i++) {
      if (i % 2 === 0) c.fillRect(20 + i * 90, tY, 46, 100);
    }
    c.restore();
    // Bombillas bajo el toldo
    for (let i = 0; i < 11; i++) {
      const lx = 90 + i * 90;
      const on = 0.65 + 0.35 * Math.sin(t * 4 + i * 0.9);
      c.fillStyle = p.alfa("#ffe08a", on * luces);
      p.circulo(c, lx, tY + 104, 11);
      c.fill();
    }
  });
  // Ventanal panorámico a la derecha (muestra la fiesta dentro)
  const v = VENTANA_CLUB;
  e.caja(c, v.x - 16, v.y - 16, v.w + 32, v.h + 32, 18, "#221a38", { plano: true, grosor: 7 });
  c.save();
  p.rectRedondo(c, v.x, v.y, v.w, v.h, 12);
  c.clip();
  // Fondo interior cálido/fucsia tras el cristal
  const gi = c.createLinearGradient(v.x, v.y, v.x, v.y + v.h);
  gi.addColorStop(0, "#4c1a66");
  gi.addColorStop(0.55, "#7d2168");
  gi.addColorStop(1, "#3d1240");
  c.fillStyle = gi;
  c.fillRect(v.x, v.y, v.w, v.h);
  // Haces de discoteca tras el cristal
  for (let i = 0; i < 3; i++) {
    const a = Math.sin(t * 1.4 + i * 2.1) * 0.35;
    c.save();
    c.translate(v.x + 110 + i * 165, v.y);
    c.rotate(a);
    c.fillStyle = p.alfa(["#ff4d9e", "#4cc9f0", "#ffc93c"][i], 0.24 * luces);
    p.poligono(c, [[-18, 0], [18, 0], [120, v.h + 60], [-120, v.h + 60]]);
    c.fill();
    c.restore();
  }
  // Mini bola de discoteca colgada
  p.circulo(c, v.x + v.w * 0.5, v.y + 72, 34);
  c.fillStyle = "#e6ecff";
  c.fill();
  c.strokeStyle = "#91a0c9";
  c.lineWidth = 3;
  c.stroke();
  // Gente de fondo bailando
  siluetaBaile(c, v.x + 95, v.y + v.h - 20, 290, p.alfa("#3a1047", 0.55), t, 0.2);
  siluetaBaile(c, v.x + 455, v.y + v.h - 20, 280, p.alfa("#3a1047", 0.55), t, 1.8);
  // Contenido específico (ej. Teo con chicas)
  if (ventanaPinta) ventanaPinta(c);
  // Reflejos diagonales en el cristal
  c.fillStyle = "rgba(255,255,255,0.12)";
  p.poligono(c, [[v.x + 40, v.y], [v.x + 130, v.y], [v.x - 10, v.y + v.h], [v.x - 100, v.y + v.h]]);
  c.fill();
  p.poligono(c, [[v.x + 360, v.y], [v.x + 405, v.y], [v.x + 265, v.y + v.h], [v.x + 220, v.y + v.h]]);
  c.fill();
  c.restore();
  // Montantes metálicos del ventanal
  c.fillStyle = "#221a38";
  c.fillRect(v.x + v.w * 0.5 - 7, v.y, 14, v.h);
  c.fillRect(v.x, v.y + v.h * 0.78, v.w, 12);
  // Zócalo bajo el ventanal
  e.caja(c, v.x - 16, v.y + v.h + 10, v.w + 32, 70, 8, "#291c3a", { plano: true, grosor: 6 });

  // Puerta del club a la izquierda
  const pd = PUERTA;
  const px0 = pd.x - pd.w / 2, py0 = pd.y - pd.h;
  // Marco de la puerta
  e.caja(c, px0 - 20, py0 - 22, pd.w + 40, pd.h + 26, 16, "#1f1833", { plano: true, grosor: 8 });
  // Interior cálido del umbral
  c.save();
  p.rectRedondo(c, px0, py0, pd.w, pd.h, 10);
  c.clip();
  const gd = c.createLinearGradient(px0, py0, px0, pd.y);
  gd.addColorStop(0, "#70246b");
  gd.addColorStop(1, "#ff9966");
  c.fillStyle = gd;
  c.fillRect(px0, py0, pd.w, pd.h);
  if (puertaPinta) puertaPinta(c);
  // Hoja de la puerta (se abre girando hacia la izquierda)
  const wHoja = pd.w * (1 - 0.72 * p.limita(puertaAbierta));
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(px0, py0);
    g.lineTo(px0 + wHoja, py0 + 28 * puertaAbierta);
    g.lineTo(px0 + wHoja, pd.y + 18 * puertaAbierta);
    g.lineTo(px0, pd.y);
    g.closePath();
  }, "#2a2042", { plano: true, grosor: 6 });
  if (wHoja > 110) {
    e.caja(c, px0 + 24, py0 + 46, Math.max(0, wHoja - 48), 290, 12, "#873374", { plano: true, grosor: 5 });
    c.fillStyle = "rgba(255,255,255,0.16)";
    p.poligono(c, [[px0 + 40, py0 + 46], [px0 + 78, py0 + 46], [px0 + 36, py0 + 336], [px0 + 24, py0 + 336]]);
    c.fill();
    // Tirador de latón
    e.caja(c, px0 + wHoja - 42, py0 + 340, 16, 110, 8, "#f2c65a", { plano: true, grosor: 4 });
  }
  c.restore();

  // Suelo de acera húmeda con reflejos y bordillo
  c.fillStyle = "#3f4663";
  c.fillRect(-500, 1520, 2200, 520);
  // Juntas de losas en perspectiva
  c.strokeStyle = "#2d334c";
  c.lineWidth = 4;
  for (let i = -3; i < 10; i++) {
    c.beginPath();
    c.moveTo(i * 180, 1520);
    c.lineTo(540 + (i * 180 - 540) * 1.9, 2000);
    c.stroke();
  }
  for (const ly of [1590, 1690, 1820]) {
    c.beginPath();
    c.moveTo(-500, ly);
    c.lineTo(1700, ly);
    c.stroke();
  }
  // Charcos reflectantes fucsia y cian
  c.fillStyle = p.alfa("#ff5ea8", 0.22 * neon);
  p.ovalo(c, 740, 1615, 220, 32);
  c.fill();
  c.fillStyle = p.alfa("#5cd6ff", 0.2 * neon);
  p.ovalo(c, 260, 1630, 155, 26);
  c.fill();
  // Bordillo y asfalto en el borde inferior
  c.fillStyle = "#565e7d";
  c.fillRect(-500, 1835, 2200, 24);
  c.fillStyle = "#202438";
  c.fillRect(-500, 1859, 2200, 300);
  // Alfombra roja en la salida del club
  e.pieza(c, (g) => p.poligono(g, [[px0 + 6, 1522], [px0 + pd.w - 6, 1522], [px0 + pd.w + 90, 1790], [px0 - 90, 1790]]), "#a82442", { plano: true, grosor: 5 });
  c.fillStyle = "#d93b5c";
  p.poligono(c, [[px0 + 26, 1526], [px0 + pd.w - 26, 1526], [px0 + pd.w + 64, 1782], [px0 - 64, 1782]]);
  c.fill();

  if (cordon) {
    posteCordon(c, 455, 965, 1575, 200);
  }
}

// ── Sitio 1b: Acera nocturna vacía (continuación exterior) ──────────────────────
// camX: desplazamiento horizontal para simular la caminata. luzFarola: 0..1.
export function calleAcera(c, t, { camX = 0, luzFarola = 1 } = {}) {
  e.cielo(c, { tiempo: "noche", t, viento: 0.2, nubes: true });
  for (const s of ESTRELLAS.slice(0, 22)) {
    const a = 0.45 + 0.55 * Math.sin(t * 2 + s.f);
    c.fillStyle = p.alfa("#fff7e0", a);
    p.circulo(c, ((s.x - camX * 0.08) % 1300 + 1300) % 1300 - 100, s.y, s.r);
    c.fill();
  }
  // Luna suave arriba a la derecha (sobre el skyline, fuera de subtítulos)
  c.fillStyle = "#fff4cc";
  p.circulo(c, 895, 220, 48);
  c.fill();
  c.fillStyle = "#1d1b4b";
  p.circulo(c, 875, 208, 42);
  c.fill();

  // Perfil de ciudad lejana
  c.fillStyle = "#1f1d45";
  for (let i = 0; i < 8; i++) {
    const bx = ((i * 210 - camX * 0.25) % 1680 + 1680) % 1680 - 240;
    const bh = 280 + ((i * 97) % 240);
    c.fillRect(bx, 1180 - bh, 185, bh + 180);
    c.fillStyle = p.alfa("#ffd275", 0.28);
    for (let ry = 0; ry < 4; ry++) {
      for (let rx = 0; rx < 3; rx++) {
        if ((i + ry + rx) % 2) c.fillRect(bx + 26 + rx * 48, 1180 - bh + 44 + ry * 62, 26, 34);
      }
    }
    c.fillStyle = "#1f1d45";
  }

  // Fachadas con persianas cerradas y escaparate apagado
  for (let i = 0; i < 4; i++) {
    const bx = ((i * 560 - camX * 0.65) % 2240 + 2240) % 2240 - 460;
    c.fillStyle = i % 2 ? "#2f294a" : "#3a2e52";
    c.fillRect(bx, 640, 520, 880);
    c.fillStyle = "#4b3c66";
    c.fillRect(bx, 632, 520, 26);
    // Persiana metálica cerrada
    c.fillStyle = "#4b4d6e";
    c.fillRect(bx + 54, 960, 412, 560);
    c.fillStyle = "#393b59";
    for (let k = 0; k < 14; k++) c.fillRect(bx + 54, 976 + k * 38, 412, 10);
    // Ventanas oscuras superiores
    for (let k = 0; k < 3; k++) {
      c.fillStyle = "#201b38";
      c.fillRect(bx + 62 + k * 142, 725, 96, 145);
      c.fillStyle = "#5c4f7a";
      c.fillRect(bx + 54 + k * 142, 868, 112, 14);
    }
    // Pequeño buzón/cartel cerrado
    e.caja(c, bx + 205, 895, 110, 40, 8, "#25203d", { plano: true, grosor: 4 });
  }

  // Acera y calzada vacía
  c.fillStyle = "#3d4460";
  c.fillRect(-500, 1510, 2200, 280);
  c.strokeStyle = "#2b3048";
  c.lineWidth = 4;
  for (let i = -2; i < 12; i++) {
    const lx = ((i * 190 - camX) % 2400 + 2400) % 2400 - 300;
    c.beginPath();
    c.moveTo(lx, 1510);
    c.lineTo(lx - 130, 1790);
    c.stroke();
  }
  c.fillStyle = "#59607f";
  c.fillRect(-500, 1775, 2200, 28);
  c.fillStyle = "#1d2236";
  c.fillRect(-500, 1803, 2200, 260);
  // Líneas de carretera
  c.fillStyle = "#c9b35a";
  for (let i = -1; i < 6; i++) {
    const dx = ((i * 340 - camX) % 2040 + 2040) % 2040 - 300;
    c.fillRect(dx, 1885, 170, 16);
  }

  // Farola de hierro forjado y cono de luz cálida
  for (let i = 0; i < 2; i++) {
    const fx = ((280 + i * 760 - camX) % 1520 + 1520) % 1520 - 140;
    if (luzFarola > 0) {
      const g = c.createRadialGradient(fx + 52, 650, 18, fx + 52, 1180, 560);
      g.addColorStop(0, p.alfa("#ffe89c", 0.55 * luzFarola));
      g.addColorStop(0.55, p.alfa("#ffd26a", 0.16 * luzFarola));
      g.addColorStop(1, p.alfa("#ffd26a", 0));
      c.fillStyle = g;
      p.poligono(c, [[fx + 10, 645], [fx + 96, 645], [fx + 350, 1660], [fx - 260, 1660]]);
      c.fill();
      c.fillStyle = p.alfa("#ffe89c", 0.22 * luzFarola);
      p.ovalo(c, fx + 48, 1645, 220, 42);
      c.fill();
    }
    e.objeto(c, (c) => {
      e.caja(c, fx - 12, 610, 24, 920, 10, "#23253a", { grosor: 6 });
      e.pieza(c, (g) => p.poligonoRedondo(g, [[fx - 34, 1530], [fx + 34, 1530], [fx + 22, 1465], [fx - 22, 1465]], 8), "#2c2f4a", { grosor: 6 });
      e.caja(c, fx - 8, 600, 74, 16, 8, "#23253a", { grosor: 5 });
      e.bola(c, fx + 52, 636, 30, "#fff2b3", { plano: true, grosor: 6 });
      e.pieza(c, (g) => p.poligono(g, [[fx + 20, 622], [fx + 84, 622], [fx + 52, 594]]), "#23253a", { plano: true, grosor: 5 });
    });
  }
}

// ── Sitio 2: Interior del club (pista, barra, lounge) ──────────────────────────
// barra: dibuja estantería iluminada atrás. sofa: dibuja sofá de fondo.
// foco: 0..1 foco cenital blanco en focoX. aura: 0..1 resplandor dorado en auraCentro.
export function interiorClub(c, t, { barra = false, sofa = false, bolaDisco = true, foco = 0, focoX = 540, luces = 1, aura = 0, auraCentro = [540, 1180] } = {}) {
  // Pared profunda violeta con paneles acústicos
  c.fillStyle = "#221636";
  c.fillRect(-500, -300, 2100, 2500);
  c.fillStyle = "#2b1d45";
  for (let i = -2; i < 10; i++) {
    p.rectRedondo(c, i * 165, 360, 138, 920, 14);
    c.fill();
  }
  // Tiras LED verticales cian y fucsia
  const ledX = [95, 320, 760, 985];
  ledX.forEach((lx, i) => {
    const col = i % 2 === 0 ? "#4cc9f0" : "#ff4d9e";
    const glow = (0.55 + 0.45 * Math.sin(t * 2.8 + i * 1.4)) * luces;
    c.fillStyle = p.alfa(col, 0.18 * glow);
    c.fillRect(lx - 26, 260, 52, 1080);
    c.fillStyle = p.alfa(col, 0.85 * glow);
    p.rectRedondo(c, lx - 6, 280, 12, 1020, 6);
    c.fill();
  });
  // Estructura superior (truss metálico) y focos móviles
  c.fillStyle = "#171126";
  c.fillRect(-400, 150, 1900, 44);
  for (const fx of [210, 540, 870]) {
    e.caja(c, fx - 26, 186, 52, 42, 10, "#2f2a4a", { plano: true, grosor: 5 });
    const a = Math.sin(t * 0.9 + fx * 0.01) * 0.25;
    c.save();
    c.translate(fx, 224);
    c.rotate(a);
    c.fillStyle = p.alfa(fx === 540 ? "#4cc9f0" : "#ff5ea8", 0.16 * luces);
    p.poligono(c, [[-20, 0], [20, 0], [240, 1400], [-240, 1400]]);
    c.fill();
    c.restore();
  }
  // Bola de discoteca
  c.fillStyle = "#484266";
  c.fillRect(536, 190, 8, 52);
  if (bolaDisco) e.bola(c, 540, 266, 44, "#c8d4f0", { plano: true, grosor: 5 });
  c.fillStyle = "#ffffff";
  if (bolaDisco) for (let i = 0; i < 6; i++) {
    p.circulo(c, 520 + ((i * 19 + t * 20) % 44), 248 + (i % 3) * 16, 6);
    c.fill();
  }

  // Barra iluminada (tras el mostrador y las personas)
  if (barra) {
    c.fillStyle = "#1f122b";
    p.rectRedondo(c, 80, 690, 920, 490, 18);
    c.fill();
    // Estantes LED cálidos
    for (const sy of [855, 1010]) {
      c.fillStyle = p.alfa("#ffc93c", 0.28);
      c.fillRect(96, sy - 14, 888, 28);
      c.fillStyle = "#4c2c46";
      c.fillRect(92, sy, 896, 20);
      c.fillStyle = "#ffd972";
      c.fillRect(102, sy + 2, 876, 5);
    }
    // Botellas
    for (const b of BOTELLAS) {
      const bx = 132 + b.idx * 98 + (b.fila % 2 ? 12 : 0);
      const baseY = b.fila === 0 ? 855 : 1010;
      const bodyH = b.h * (1 - b.cuello);
      c.fillStyle = b.color;
      p.rectRedondo(c, bx - b.w / 2, baseY - bodyH, b.w, bodyH, 8);
      c.fill();
      c.fillRect(bx - b.w * 0.22, baseY - b.h, b.w * 0.44, b.h * b.cuello + 4);
      c.fillStyle = "rgba(255,255,255,0.45)";
      c.fillRect(bx - b.w * 0.28, baseY - bodyH + 10, 6, bodyH - 22);
      // Etiqueta crema
      c.fillStyle = "#fff5e0";
      c.fillRect(bx - b.w * 0.36, baseY - bodyH * 0.62, b.w * 0.72, bodyH * 0.26);
    }
  }

  // Sofá capitoné semicircular (capa trasera)
  if (sofa) {
    sofaLounge(c, 540, 1490, 920, 390);
  }

  // Suelo de pista de baile satinado en perspectiva
  c.fillStyle = "#2d2042";
  c.fillRect(-500, 1380, 2100, 760);
  // Líneas de parqué / baldosas luminosas
  c.strokeStyle = "#3f2e5c";
  c.lineWidth = 4;
  for (let i = -3; i < 11; i++) {
    c.beginPath();
    c.moveTo(i * 150, 1380);
    c.lineTo(540 + (i * 150 - 540) * 2.1, 2000);
    c.stroke();
  }
  for (const ry of [1465, 1575, 1715, 1880]) {
    c.beginPath();
    c.moveTo(-500, ry);
    c.lineTo(1600, ry);
    c.stroke();
  }
  // Reflejos suaves en la pista
  c.fillStyle = p.alfa("#4cc9f0", 0.14 * luces);
  p.ovalo(c, 270, 1590, 210, 48);
  c.fill();
  c.fillStyle = p.alfa("#ff4d9e", 0.14 * luces);
  p.ovalo(c, 810, 1620, 225, 52);
  c.fill();

  // Aura cálida dorada (efecto de mera exposición)
  if (aura > 0) {
    const g = c.createRadialGradient(auraCentro[0], auraCentro[1], 40, auraCentro[0], auraCentro[1], 680);
    g.addColorStop(0, p.alfa("#ffd95c", 0.58 * aura));
    g.addColorStop(0.55, p.alfa("#ff9f43", 0.25 * aura));
    g.addColorStop(1, p.alfa("#221636", 0));
    c.fillStyle = g;
    c.fillRect(-500, -300, 2100, 2500);
  }

  // Foco cenital blanco sobre Bruno
  if (foco > 0) {
    const g = c.createLinearGradient(focoX, 180, focoX, 1720);
    g.addColorStop(0, p.alfa("#ffffff", 0.56 * foco));
    g.addColorStop(0.65, p.alfa("#e6f2ff", 0.26 * foco));
    g.addColorStop(1, p.alfa("#ffffff", 0.08 * foco));
    c.fillStyle = g;
    p.poligono(c, [[focoX - 42, 180], [focoX + 42, 180], [focoX + 340, 1710], [focoX - 340, 1710]]);
    c.fill();
    c.fillStyle = p.alfa("#eef7ff", 0.42 * foco);
    p.ovalo(c, focoX, 1665, 290, 58);
    c.fill();
  }
}

// Mostrador de barra de bar (para poner delante de las personas que atienden o apoyan el codo).
// y = línea superior de la encimera.
export function barraDelante(c, y = 1265, x0 = 40, x1 = 1040) {
  const w = x1 - x0;
  e.objeto(c, (c) => {
    // Cuerpo de madera de caoba con molduras
    e.caja(c, x0 + 18, y + 36, w - 36, 480, 12, "#4f2536", { grosor: 7 });
    c.fillStyle = "#3a1927";
    for (let i = 0; i < 4; i++) {
      const px = x0 + 52 + i * ((w - 104) / 4);
      const pw = (w - 104) / 4 - 28;
      p.rectRedondo(c, px, y + 78, Math.max(0, pw), 290, 14);
      c.fill();
    }
    // Tira LED bajo el borde
    c.fillStyle = p.alfa("#ff9f43", 0.8);
    c.fillRect(x0 + 26, y + 40, w - 52, 8);
    // Reposapiés metálico
    e.caja(c, x0 + 8, y + 410, w - 16, 22, 11, "#d4a64a", { plano: true, grosor: 5 });
    // Encimera oscura brillante
    e.caja(c, x0, y, w, 44, 16, "#7a3b48", { grosor: 7 });
    c.fillStyle = "rgba(255,255,255,0.22)";
    c.fillRect(x0 + 26, y + 10, w - 52, 9);
  });
}

// Sofá capitoné semicircular de terciopelo grosella (se dibuja detrás de la gente sentada).
// (x, y) = centro de la base del respaldo/asiento.
export function sofaLounge(c, x = 540, y = 1490, w = 920, h = 380) {
  e.objeto(c, (c) => {
    // Respaldo curvado
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x - w / 2, y);
      g.lineTo(x - w / 2, y - h * 0.56);
      g.quadraticCurveTo(x - w / 2, y - h, x, y - h);
      g.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y - h * 0.56);
      g.lineTo(x + w / 2, y);
      g.closePath();
    }, "#682058", { grosor: 8 });
    // Botones capitoné
    c.fillStyle = "#46113b";
    for (let r = 0; r < 2; r++) {
      for (let i = -3; i <= 3; i++) {
        p.circulo(c, x + i * (w * 0.115), y - h * (0.48 + r * 0.24) + Math.abs(i) * 8, 9);
        c.fill();
      }
    }
    // Cojines acento en las esquinas
    e.caja(c, x - w * 0.44, y - h * 0.48, 120, 110, 26, "#ffc93c", { grosor: 6 });
    e.caja(c, x + w * 0.44 - 120, y - h * 0.48, 120, 110, 26, "#37c98b", { grosor: 6 });
    // Asiento acolchado
    e.caja(c, x - w * 0.51, y - h * 0.26, w * 1.02, h * 0.34, 34, "#852a6f", { grosor: 7 });
  });
}

// Mesa redonda baja de mármol y latón (se dibuja delante de la gente sentada).
// (x, y) = centro del tablero.
export function mesaRedonda(c, x = 540, y = 1435, w = 520, h = 115) {
  sombra(c, x, y + 235, w * 0.34, 0.3);
  e.objeto(c, (c) => {
    // Pedestal y base
    e.caja(c, x - 28, y + 36, 56, 195, 14, "#c99b49", { grosor: 7 });
    e.pieza(c, (g) => p.ovalo(g, x, y + 232, w * 0.28, 34), "#b08235", { grosor: 7 });
    // Canto metálico del tablero
    e.pieza(c, (g) => p.ovalo(g, x, y + 18, w / 2, h / 2), "#d4a64a", { plano: true, grosor: 8 });
    // Tablero de mármol claro
    e.pieza(c, (g) => p.ovalo(g, x, y, w / 2, h / 2), "#f2f4fa", { plano: true, grosor: 7 });
    // Vetas sutiles
    c.save();
    p.ovalo(c, x, y, w / 2 - 12, h / 2 - 12);
    c.clip();
    c.strokeStyle = "#ccd3e6";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x - w * 0.35, y - 20);
    c.quadraticCurveTo(x - 40, y + 18, x + w * 0.18, y - 12);
    c.moveTo(x - 20, y + 32);
    c.quadraticCurveTo(x + 90, y + 8, x + w * 0.36, y + 22);
    c.stroke();
    c.restore();
  });
}

// Columna acanalada del club con tira LED vertical (escena de Bruno guardando su chaqueta).
// (x, y) = centro superior/inferior: x centro, y = base en el suelo.
export function columnaClub(c, x, y = 1660, w = 220, h = 1380) {
  const topY = y - h;
  e.objeto(c, (c) => {
    e.caja(c, x - w / 2, topY, w, h, 14, "#4b4e6d", { grosor: 8 });
    // Estrías verticales
    c.fillStyle = "#3a3d59";
    for (let i = -2; i <= 2; i++) {
      c.fillRect(x + i * (w * 0.17) - 7, topY + 60, 14, h - 130);
    }
    // Tira LED fina lateral
    c.fillStyle = "#4cc9f0";
    c.fillRect(x + w / 2 - 18, topY + 40, 8, h - 80);
    // Zócalo y capitel
    e.caja(c, x - w * 0.58, y - 62, w * 1.16, 62, 12, "#2f314a", { grosor: 7 });
    e.caja(c, x - w * 0.58, topY, w * 1.16, 54, 12, "#2f314a", { grosor: 7 });
  });
}

// ── Sitio 3: Baño del club frente al espejo ────────────────────────────────────
// espejo: caja { x, y, w, h } centrada en (x, y) para el gran espejo de camerino.
export function banioClub(c, t, { espejoX = 540, espejoY = 855, espejoW = 730, espejoH = 560 } = {}) {
  // Pared de azulejos verde agua
  c.fillStyle = "#3ba99c";
  c.fillRect(-400, -200, 1900, 2200);
  for (let row = 0; row < 20; row++) {
    const off = (row % 2) * 85;
    for (let col = -1; col < 10; col++) {
      c.fillStyle = (row + col) % 2 ? "#359b8e" : "#44b8aa";
      c.fillRect(col * 170 + off - 120, 200 + row * 72, 162, 64);
    }
  }
  // Cenefa oscura
  c.fillStyle = "#1f4e52";
  c.fillRect(-400, 1265, 1900, 28);
  // Espejo biselado de camerino con bombillas cálidas
  const ex = espejoX - espejoW / 2, ey = espejoY - espejoH / 2;
  e.objeto(c, (c) => {
    e.caja(c, ex - 44, ey - 44, espejoW + 88, espejoH + 88, 30, "#24304a", { grosor: 8 });
    e.caja(c, ex, ey, espejoW, espejoH, 16, "#b7e2f2", { plano: true, grosor: 7 });
    c.save();
    p.rectRedondo(c, ex, ey, espejoW, espejoH, 16);
    c.clip();
    const g = c.createLinearGradient(ex, ey, ex + espejoW, ey + espejoH);
    g.addColorStop(0, "#d9f3ff");
    g.addColorStop(0.5, "#a6d8eb");
    g.addColorStop(1, "#89c2d9");
    c.fillStyle = g;
    c.fillRect(ex, ey, espejoW, espejoH);
    // Reflejos diagonales suaves
    c.fillStyle = "rgba(255,255,255,0.42)";
    p.poligono(c, [[ex + 80, ey], [ex + 195, ey], [ex + 25, ey + espejoH], [ex - 90, ey + espejoH]]);
    c.fill();
    p.poligono(c, [[ex + 430, ey], [ex + 490, ey], [ex + 320, ey + espejoH], [ex + 260, ey + espejoH]]);
    c.fill();
    c.restore();
    // Bombillas alrededor del marco
    const totalX = 6, totalY = 4;
    const bulb = (bx, by, i) => {
      const f = 0.85 + 0.15 * Math.sin(t * 3 + i * 0.7);
      c.fillStyle = p.alfa("#ffeaa3", 0.35 * f);
      p.circulo(c, bx, by, 30);
      c.fill();
      e.bola(c, bx, by, 18, "#fff7d6", { plano: true, grosor: 5 });
    };
    for (let i = 0; i < totalX; i++) {
      const bx = ex + 40 + (i * (espejoW - 80)) / (totalX - 1);
      bulb(bx, ey - 22, i);
      bulb(bx, ey + espejoH + 22, i + 10);
    }
    for (let i = 1; i < totalY - 1; i++) {
      const by = ey + (i * espejoH) / (totalY - 1);
      bulb(ex - 22, by, i + 20);
      bulb(ex + espejoW + 22, by, i + 30);
    }
  });
}

// Encimera de mármol del baño con grifo y lavabo (delante de Bruno o parte baja del baño).
export function encimeraBanio(c, y = 1480) {
  e.objeto(c, (c) => {
    // Mueble inferior
    c.fillStyle = "#2b4257";
    c.fillRect(-100, y + 48, 1280, 560);
    // Encimera mármol
    e.caja(c, -60, y, 1200, 62, 16, "#edf2f7", { grosor: 7 });
    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(80, y + 26);
    c.quadraticCurveTo(220, y + 10, 380, y + 36);
    c.moveTo(640, y + 20);
    c.quadraticCurveTo(790, y + 46, 980, y + 18);
    c.stroke();
    // Grifo cromado a la izquierda
    e.caja(c, 160, y - 108, 30, 114, 12, "#c3cbdc", { grosor: 6 });
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(175, y - 102);
      g.quadraticCurveTo(225, y - 148, 255, y - 78);
      g.lineTo(234, y - 72);
      g.quadraticCurveTo(212, y - 120, 175, y - 82);
      g.closePath();
    }, "#d5dceb", { grosor: 6 });
    // Dispensador de jabón a la derecha
    e.caja(c, 855, y - 115, 76, 118, 20, "#37c98b", { grosor: 6 });
    e.caja(c, 879, y - 145, 28, 34, 8, "#d5dceb", { grosor: 5 });
    e.caja(c, 845, y - 154, 62, 14, 7, "#c3cbdc", { grosor: 5 });
  });
}

// ── Objetos y utilería ────────────────────────────────────────────────────────

// Peine de peluquero con lomo grueso y púas espaciadas. (x, y) = centro.
export function peine(c, x, y, largo = 140, ang = 0, color = "#f2b749") {
  const alto = largo * 0.28;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    e.caja(c, -largo / 2, -alto / 2, largo, alto * 0.42, alto * 0.18, color, { grosor: 5 });
    const n = 10, paso = (largo * 0.88) / n;
    for (let i = 0; i < n; i++) {
      e.caja(c, -largo * 0.44 + i * paso, -alto * 0.1, paso * 0.56, alto * 0.62, 3, color, { plano: true, grosor: 3 });
    }
    c.restore();
  });
}

// Cronómetro flotante de 40 minutos: (x, y) = centro, r = radio del bisel.
// progreso: 0..1 del sector rojo. alerta: 0..1 pulso rojo. texto: display inferior.
export function reloj40(c, x, y, r = 165, t = 0, { texto = "40:00", progreso = 1, alerta = 1 } = {}) {
  const pulso = 1 + 0.03 * alerta * Math.sin(t * 7);
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.scale(pulso, pulso);
    // Pulsador lateral y corona superior
    c.save();
    c.rotate(0.65);
    e.caja(c, -r * 0.12, -r - r * 0.28, r * 0.24, r * 0.24, 8, "metal", { grosor: 6 });
    c.restore();
    e.caja(c, -r * 0.16, -r - r * 0.34, r * 0.32, r * 0.28, 10, "metal", { grosor: 6 });
    e.caja(c, -r * 0.24, -r - r * 0.42, r * 0.48, r * 0.14, 8, "#d6dfee", { grosor: 5 });
    // Caja metálica y esfera blanca
    e.bola(c, 0, 0, r, "#aeb9d4", { grosor: 8 });
    e.bola(c, 0, 0, r * 0.84, "claro", { plano: true, grosor: 6 });
    // Sector rojo que marca el tiempo
    if (progreso > 0.005) {
      c.fillStyle = p.alfa("#ff3b4e", 0.38 + 0.2 * alerta);
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, Math.max(0, r * 0.72), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, progreso) * 0.67);
      c.closePath();
      c.fill();
    }
    // Marcas de horas/minutos
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.lineWidth = i % 3 === 0 ? 8 : 5;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64);
      c.lineTo(Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76);
      c.stroke();
    }
    // Aguja minutera rápida
    const angAguja = -Math.PI / 2 + progreso * Math.PI * 2 * 0.67;
    c.strokeStyle = e.color.mal;
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(angAguja) * r * 0.56, Math.sin(angAguja) * r * 0.56);
    c.stroke();
    e.bola(c, 0, 0, r * 0.08, e.color.contorno, { plano: true, sinBorde: true });
    // Placa digital roja debajo
    e.caja(c, -r * 0.68, r * 0.22, r * 1.36, r * 0.48, 16, "#241933", { plano: true, grosor: 6 });
    c.font = e.letra("fuerte", Math.round(r * 0.34));
    c.fillStyle = "#ff4d5a";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(texto, 0, r * 0.47);
    c.restore();
  });
}

// Cruz roja gigante en X con volumen y contorno. (x, y) = centro, tam = ancho total.
export function cruzError(c, x, y, tam = 320, { ang = 0, escala = 1 } = {}) {
  if (escala <= 0.02) return;
  const s = tam / 2, w = tam * 0.22;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.scale(escala, escala);
    e.pieza(c, (g) => {
      g.beginPath();
      const arm = (a) => {
        const ca = Math.cos(a), sa = Math.sin(a);
        return [
          [ca * s - sa * w * 0.5, sa * s + ca * w * 0.5],
          [ca * s + sa * w * 0.5, sa * s - ca * w * 0.5],
        ];
      };
      // Polígono en cruz girada 45°
      const d = w * 0.7;
      p.poligonoRedondo(g, [
        [0, -d],
        [s - d * 0.4, -s], [s, -s + d * 0.4],
        [d, 0],
        [s, s - d * 0.4], [s - d * 0.4, s],
        [0, d],
        [-s + d * 0.4, s], [-s, s - d * 0.4],
        [-d, 0],
        [-s, -s + d * 0.4], [-s + d * 0.4, -s],
      ], 14);
      void arm;
    }, e.color.mal, { grosor: 9 });
    // Brillo diagonal blanco en la parte superior izquierda
    c.strokeStyle = "rgba(255,255,255,0.45)";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-s * 0.65, -s * 0.58);
    c.lineTo(-s * 0.24, -s * 0.18);
    c.stroke();
    c.restore();
  });
}

// Ondas de música/sonido rotas en zigzag alrededor de (x, y).
export function ondasRotas(c, x, y, r = 240, opacidad = 1) {
  if (opacidad <= 0.02) return;
  c.save();
  c.globalAlpha *= opacidad;
  for (const lado of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      const rr = r + k * 56;
      c.strokeStyle = e.color.contorno;
      c.lineWidth = 16;
      c.lineCap = "round";
      c.lineJoin = "round";
      const trazo = () => {
        c.beginPath();
        c.moveTo(x + lado * rr * 0.85, y - rr * 0.5);
        c.lineTo(x + lado * rr * 1.05, y - rr * 0.2);
        c.lineTo(x + lado * rr * 0.88, y);
        c.lineTo(x + lado * rr * 1.12, y + rr * 0.25);
        c.lineTo(x + lado * rr * 0.82, y + rr * 0.52);
      };
      trazo();
      c.stroke();
      c.strokeStyle = "#ffc93c";
      c.lineWidth = 8;
      trazo();
      c.stroke();
    }
  }
  c.restore();
}

// Tarjeta de emparejamiento (Matching Hypothesis): (x, y) = centro, w × h.
// nivel: "alta" (dorada con corona y estrellas) o "media" (verde esmeralda con corazón).
// etiqueta: texto opcional corto. ang: rotación en radianes.
export function tarjetaMatch(c, x, y, w = 290, h = 360, { nivel = "alta", etiqueta = "", ang = 0, escala = 1 } = {}) {
  const esAlta = nivel === "alta";
  const color = esAlta ? "#ffd24d" : "#2fd18c";
  const bordeInt = esAlta ? "#fff3b0" : "#b8ffdf";
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.scale(escala, escala);
    e.caja(c, -w / 2, -h / 2, w, h, 34, color, { grosor: 8 });
    e.caja(c, -w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 22, esAlta ? "#2e2445" : "#1e3d3a", { plano: true, grosor: 6 });
    // Marco interior
    c.strokeStyle = bordeInt;
    c.lineWidth = 5;
    p.rectRedondo(c, -w / 2 + 34, -h / 2 + 34, w - 68, h - 68, 16);
    c.stroke();
    // Icono central reconocible (estrella/corona frente a corazón/sonrisa)
    if (esAlta) {
      e.pieza(c, (g) => p.estrella(g, 0, -24, 5, w * 0.25, w * 0.11), "#ffd94a", { plano: true, grosor: 6 });
      // Corona pequeña arriba
      e.pieza(c, (g) => p.poligono(g, [[-34, -h * 0.3], [-42, -h * 0.39], [-18, -h * 0.34], [0, -h * 0.42], [18, -h * 0.34], [42, -h * 0.39], [34, -h * 0.3]]), "#ffdf5c", { plano: true, grosor: 5 });
    } else {
      e.pieza(c, (g) => p.corazon(g, 0, -18, w * 0.46), "#ff6b8b", { plano: true, grosor: 6 });
    }
    if (etiqueta) {
      c.font = e.letra("fuerte", Math.round(w * 0.19));
      c.fillStyle = "#ffffff";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(etiqueta, 0, h * 0.28);
    }
    c.restore();
  });
}

// Sello de madera gigante visto de lado/3/4: (x, y) = centro de la base de goma.
// color: color de la goma/tinta.
export function selloMadera(c, x, y, w = 290, h = 150, { color = "#ff3b4e", ang = 0 } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Goma inferior manchada de tinta
    e.caja(c, -w * 0.46, -24, w * 0.92, 26, 8, color, { plano: true, grosor: 7 });
    // Bloque de madera
    e.caja(c, -w * 0.5, -h * 0.52, w, h * 0.38, 16, "#b06d42", { grosor: 8 });
    // Base metálica del pomo
    e.caja(c, -w * 0.18, -h * 0.72, w * 0.36, h * 0.22, 12, "metal", { grosor: 7 });
    // Empuñadura torneada de madera
    e.caja(c, -w * 0.13, -h * 1.45, w * 0.26, h * 0.76, 22, "#c87d4b", { grosor: 7 });
    e.bola(c, 0, -h * 1.56, w * 0.23, "#d98e59", { grosor: 8 });
    c.fillStyle = "rgba(255,255,255,0.3)";
    p.ovalo(c, -w * 0.08, -h * 1.66, w * 0.08, w * 0.05, -0.5);
    c.fill();
    c.restore();
  });
}

// Estampa de tinta sobre ropa o pantalla: (x, y) = centro, texto = "VAIN" o "ALOOF".
export function estampaTinta(c, x, y, texto, { color = "#ff3b4e", ang = -0.1, tam = 90, opacidad = 1, escala = 1 } = {}) {
  if (opacidad <= 0.01 || escala <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);
  c.scale(escala, escala);
  c.font = e.letra("fuerte", tam);
  const w = c.measureText(texto).width + tam * 0.78;
  const h = tam * 1.42;
  // Placa semitransparente para máxima legibilidad en móvil
  c.fillStyle = p.alfa("#fff8f0", 0.94);
  p.rectRedondo(c, -w / 2, -h / 2, w, h, 18);
  c.fill();
  c.strokeStyle = color;
  c.lineWidth = 12;
  p.rectRedondo(c, -w / 2, -h / 2, w, h, 18);
  c.stroke();
  c.lineWidth = 4;
  p.rectRedondo(c, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 10);
  c.stroke();
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(texto, 0, tam * 0.04);
  c.restore();
}

// Copa de cóctel/martini con tallo fino: (x, y) = centro de la copa.
export function copa(c, x, y, h = 130, { liquido = "#ff5c8a", ang = 0 } = {}) {
  const w = h * 0.72;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Base y tallo
    e.caja(c, -w * 0.34, h * 0.42, w * 0.68, 12, 6, "#d7ecfa", { plano: true, grosor: 5 });
    e.caja(c, -5, 0, 10, h * 0.45, 5, "#d7ecfa", { plano: true, grosor: 5 });
    // Cono de cristal y líquido
    const tri = (g) => p.poligono(g, [[-w / 2, -h * 0.45], [w / 2, -h * 0.45], [0, h * 0.08]]);
    e.pieza(c, tri, "#e4f5ff", { plano: true, grosor: 5 });
    c.save();
    tri(c);
    c.clip();
    c.fillStyle = liquido;
    c.fillRect(-w, -h * 0.28, w * 2, h);
    c.fillStyle = "rgba(255,255,255,0.45)";
    c.fillRect(-w * 0.36, -h * 0.38, 10, h * 0.45);
    c.restore();
    // Rodaja de lima en el borde
    e.bola(c, w * 0.36, -h * 0.42, h * 0.12, "#8ce043", { plano: true, grosor: 4 });
    c.restore();
  });
}

// Vaso alto de refresco con hielo y pajita: (x, y) = centro.
export function refresco(c, x, y, h = 140, { color = "#ff9f43", pajita = true, ang = 0 } = {}) {
  const w = h * 0.56;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    if (pajita) {
      e.trazo(c, (g) => {
        g.beginPath();
        g.moveTo(w * 0.12, -h * 0.2);
        g.lineTo(w * 0.32, -h * 0.72);
        g.lineTo(w * 0.54, -h * 0.76);
      }, { papel: "#1f1b3d", grosor: 18 });
      e.trazo(c, (g) => {
        g.beginPath();
        g.moveTo(w * 0.12, -h * 0.2);
        g.lineTo(w * 0.32, -h * 0.72);
        g.lineTo(w * 0.54, -h * 0.76);
      }, { papel: "#ff5c5c", grosor: 10 });
    }
    const forma = (g) => {
      g.beginPath();
      g.moveTo(-w / 2, -h / 2);
      g.lineTo(w / 2, -h / 2);
      g.lineTo(w * 0.38, h / 2);
      g.lineTo(-w * 0.38, h / 2);
      g.closePath();
    };
    e.pieza(c, forma, "#e8f6ff", { plano: true, grosor: 5 });
    c.save();
    forma(c);
    c.clip();
    c.fillStyle = color;
    c.fillRect(-w, -h * 0.25, w * 2, h);
    // Hielos
    c.fillStyle = "rgba(255,255,255,0.65)";
    p.rectRedondo(c, -w * 0.25, -h * 0.16, w * 0.28, w * 0.26, 5);
    c.fill();
    p.rectRedondo(c, w * 0.02, -h * 0.02, w * 0.26, w * 0.24, 5);
    c.fill();
    c.restore();
    c.restore();
  });
}

// Taburete alto de club: (x, y) = centro del apoyo en el suelo, h = altura hasta el asiento.
export function taburete(c, x, y, h = 340, { ang = 0, color = "#d64550" } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Base y patas metálicas
    e.pieza(c, (g) => p.ovalo(g, 0, -10, 88, 22), "#9aa4bf", { plano: true, grosor: 6 });
    e.caja(c, -14, -h + 26, 28, h - 38, 10, "#c3cbdc", { grosor: 6 });
    // Aro reposapiés
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 22;
    p.ovalo(c, 0, -h * 0.34, 62, 16);
    c.stroke();
    c.strokeStyle = "#d9e1f0";
    c.lineWidth = 10;
    p.ovalo(c, 0, -h * 0.34, 62, 16);
    c.stroke();
    // Asiento acolchado
    e.caja(c, -74, -h - 26, 148, 56, 26, color, { grosor: 7 });
    c.fillStyle = "rgba(255,255,255,0.22)";
    p.rectRedondo(c, -52, -h - 14, 104, 12, 6);
    c.fill();
    c.restore();
  });
}

// Americana azul marino doblada/sujetada por Bruno (para «guarding your jacket»).
// (x, y) = centro de la prenda, w = ancho.
export function chaquetaDoblada(c, x, y, w = 230, { color = "#2c3e6b", ang = 0 } = {}) {
  const h = w * 1.15;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Cuerpo de la americana doblada
    e.pieza(c, (g) => p.poligonoRedondo(g, [
      [-w * 0.44, -h * 0.46],
      [w * 0.44, -h * 0.46],
      [w * 0.5, h * 0.48],
      [-w * 0.5, h * 0.48],
    ], 22), color, { grosor: 7 });
    // Solapas en V
    e.pieza(c, (g) => p.poligono(g, [[-w * 0.24, -h * 0.46], [0, -h * 0.04], [-w * 0.3, -h * 0.08]]), "#3b528c", { plano: true, grosor: 5 });
    e.pieza(c, (g) => p.poligono(g, [[w * 0.24, -h * 0.46], [0, -h * 0.04], [w * 0.3, -h * 0.08]]), "#3b528c", { plano: true, grosor: 5 });
    // Pañuelo celeste en el bolsillo
    e.pieza(c, (g) => p.poligono(g, [[w * 0.14, -h * 0.02], [w * 0.24, -h * 0.14], [w * 0.32, -h * 0.02]]), "#7692e8", { plano: true, grosor: 4 });
    c.fillStyle = "#1c2847";
    c.fillRect(w * 0.1, -h * 0.02, w * 0.26, 8);
    // Botones dorados
    for (const by of [h * 0.08, h * 0.24]) {
      e.bola(c, 0, by, 9, "#ffd972", { plano: true, grosor: 4 });
    }
    c.restore();
  });
}

// Espejo de bolsillo (polvera plateada redonda abierta): (x, y) = centro del espejo.
// abierto: 0..1 apertura de la tapa superior. t: para destello en el cristal.
export function espejoBolsillo(c, x, y, r = 105, { abierto = 1, ang = 0, t = 0, reflejo = true } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Tapa superior abierta en bisagra
    if (abierto > 0.05) {
      c.save();
      c.translate(0, -r * 0.88);
      c.scale(1, 0.48 + 0.52 * abierto);
      e.bola(c, 0, -r * 0.72, r * 0.92, "#b8c2db", { grosor: 7 });
      e.bola(c, 0, -r * 0.72, r * 0.72, "#d8e1f2", { plano: true, grosor: 5 });
      c.restore();
    }
    // Bisagra plateada
    e.caja(c, -r * 0.26, -r * 1.02, r * 0.52, r * 0.2, 8, "#8c97b5", { plano: true, grosor: 5 });
    // Base del espejo y cristal
    e.bola(c, 0, 0, r, "#c3cbdc", { grosor: 8 });
    e.bola(c, 0, 0, r * 0.8, "#bfe8ff", { plano: true, grosor: 6 });
    if (reflejo) {
      c.save();
      p.circulo(c, 0, 0, r * 0.78);
      c.clip();
      // Pequeño reflejo del mechón rubio de Bruno
      c.fillStyle = "#d9952f";
      p.ovalo(c, 0, -r * 0.36, r * 0.62, r * 0.36, -0.15);
      c.fill();
      c.fillStyle = "#f2c199";
      p.circulo(c, 0, r * 0.26, r * 0.62);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.52)";
      p.poligono(c, [[-r * 0.8, -r * 0.2], [-r * 0.3, -r * 0.85], [0, -r * 0.85], [-r * 0.55, r * 0.1]]);
      c.fill();
      c.restore();
      destello(c, r * 0.34, -r * 0.32, r * 0.22 * (0.7 + 0.3 * Math.sin(t * 7)), "#ffffff", t);
    }
    c.restore();
  });
}

// Muro de perfección (ladrillos/sillares grises): (x, y) = centro de la base del muro.
// progreso: 0..1 cuánto ha crecido desde abajo. rotura: 0..1 explosión en pedazos.
const AZ_MURO = p.azar("muro-bloques");
const SEM_MURO = Array.from({ length: 42 }, () => ({
  vx: AZ_MURO.entre(-680, 680),
  vy: AZ_MURO.entre(-860, -180),
  giro: AZ_MURO.entre(-6, 6),
  tono: AZ_MURO.uno(["#7d8499", "#8c93a8", "#6d7487"]),
}));

export function muroLadrillos(c, x, y, w = 820, h = 760, { filas = 7, cols = 5, progreso = 1, rotura = 0, t = 0 } = {}) {
  const bw = w / cols, bh = h / filas;
  const visibles = Math.ceil(filas * p.limita(progreso));
  let idx = 0;
  for (let r = 0; r < filas; r++) {
    const filaOff = (r % 2) * (bw * 0.32);
    const localR = r;
    const subiendo = p.limita(progreso * filas - localR);
    if (subiendo <= 0.01 && rotura <= 0) continue;
    for (let k = 0; k < cols; k++) {
      const sem = SEM_MURO[idx % SEM_MURO.length];
      idx++;
      const bx0 = x - w / 2 + k * bw + filaOff - (r % 2 ? bw * 0.16 : 0);
      const cw = r % 2 && k === cols - 1 ? bw * 0.84 : bw;
      const by0 = y - (r + 1) * bh;
      const lift = (1 - p.llega(subiendo)) * -120;
      const s = rotura * 1.15;
      const px = bx0 + cw / 2 + sem.vx * s;
      const py = by0 + bh / 2 + lift + sem.vy * s + 1350 * s * s;
      const ang = sem.giro * s;
      const alpha = r < visibles ? p.limita(subiendo * 2) * (1 - p.rango(rotura, 0.72, 1)) : 0;
      if (alpha <= 0.02) continue;
      c.save();
      c.globalAlpha *= alpha;
      c.translate(px, py);
      c.rotate(ang);
      e.caja(c, -cw / 2 + 4, -bh / 2 + 4, Math.max(4, cw - 8), Math.max(4, bh - 8), 10, sem.tono, { grosor: 6 });
      // Textura discreta de piedra/hormigón
      c.fillStyle = "rgba(255,255,255,0.12)";
      c.fillRect(-cw / 2 + 16, -bh / 2 + 14, Math.max(0, cw - 42), 8);
      c.restore();
    }
  }
  void t;
}

// Barra medidora horizontal para «FEAR ↓» / «ATTRACTION ↑».
// (x, y) = centro, valor = 0..1.
export function barraMedidora(c, x, y, w = 440, h = 68, { etiqueta = "", valor = 0.5, color = "#21c063", flecha = "up" } = {}) {
  e.objeto(c, (c) => {
    e.caja(c, x - w / 2, y - h / 2, w, h, h / 2, "#241933", { plano: true, grosor: 7 });
    const innerW = Math.max(0, (w - 18) * p.limita(valor));
    if (innerW > 12) {
      e.caja(c, x - w / 2 + 9, y - h / 2 + 9, innerW, h - 18, (h - 18) / 2, color, { plano: true, sinBorde: true });
    }
    if (etiqueta) {
      c.font = e.letra("fuerte", Math.round(h * 0.56));
      c.fillStyle = "#ffffff";
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.fillText(etiqueta + (flecha === "down" ? " ↓" : " ↑"), x - w / 2 + 26, y + 3);
    }
  });
}

// Botón de compartir (avión de papel) para el cierre. (x, y) = centro, r = radio.
export function botonCompartir(c, x, y, r = 74, { pulso = 0 } = {}) {
  const s = 1 + 0.08 * pulso;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    e.bola(c, 0, 0, r, "principal", { grosor: 7 });
    e.pieza(c, (g) => p.poligono(g, [
      [-r * 0.42, -r * 0.02],
      [r * 0.44, -r * 0.36],
      [r * 0.14, r * 0.42],
      [-r * 0.04, r * 0.08],
    ]), "claro", { plano: true, grosor: 5 });
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(r * 0.44, -r * 0.36);
    c.lineTo(-r * 0.04, r * 0.08);
    c.stroke();
    c.restore();
  });
}

// ── Lo del movimiento: bailar, correr, polvo, corazones, el taxi ───────────────
// Alguien que baila: bota, se balancea y levanta los brazos. fase: para que no vayan todos a la vez.
export function baila(c, t, { x, suelo, alto, fase = 0, fuerza = 1, ...resto }) {
  const w = t * 9 + fase, bota = Math.abs(Math.sin(w)) * alto * 0.055 * fuerza;
  sombra(c, x, suelo + 6, alto * 0.17 * (1 - bota / alto));
  return p.persona(c, e, { x: x + Math.sin(w / 2) * alto * 0.02, suelo: suelo - bota, alto, giro: 0.09 * fuerza * Math.sin(w / 2), pose: "arriba", cara: "contento", t: t + fase, ...resto });
}
export function polvo(c, x, y, r, u, { dir = 1, color = "#d9d3ee" } = {}) {
  if (u <= 0 || u >= 1) return;
  c.save(); c.globalAlpha *= 1 - u; c.fillStyle = color;
  for (let i = 0; i < 7; i++) { p.circulo(c, x + dir * r * (0.3 + i * 0.26) * p.llega(u), y - r * (0.1 + 0.32 * ((i * 0.618) % 1)) * p.llega(u), r * (0.16 + 0.17 * ((i * 0.37) % 1)) * (0.5 + u)); c.fill(); }
  c.restore();
}
// Rayas de velocidad de lado a lado.
export function rayas(c, t, { y0 = 560, y1 = 1500, n = 12, dir = 1, color = "rgba(255,255,255,0.5)", v = 2600 } = {}) {
  const r = p.azar("rayas"); c.save(); c.strokeStyle = color; c.lineCap = "round";
  for (let i = 0; i < n; i++) { const L = r.entre(120, 380), y = r.entre(y0, y1), x = ((((r() * 1700 + dir * t * v * r.entre(0.7, 1.2)) % 1700) + 1700) % 1700) - 350; c.lineWidth = r.entre(5, 13); c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke(); }
  c.restore();
}
export function corazones(c, x, y, t, { n = 6, ancho = 260, alto = 420, tam = 62, desde = -9 } = {}) {
  for (let i = 0; i < n; i++) { const u = (t * 0.75 + i / n) % 1, nace = t - u / 0.75; if (nace < desde) continue; const X = x + (((i * 0.618) % 1) - 0.5) * ancho + 26 * Math.sin(t * 4 + i * 2); c.save(); c.globalAlpha *= Math.min(1, 3 * (1 - u)); const w = tam * (0.6 + 0.5 * ((i * 0.37) % 1)) * p.llega(Math.min(1, u * 4)); if (w > 6) e.pieza(c, (g) => p.corazon(g, X, y - u * alto, w), i % 2 ? "#ff4d9e" : "#ff5c5c", { grosor: 5 }); c.restore(); }
}
export function confeti(c, x, y, t, t0, { n = 40, fuerza = 900, semilla = "conf" } = {}) {
  const u = t - t0; if (u <= 0 || u > 2.6) return; const r = p.azar(semilla);
  for (let i = 0; i < n; i++) { const a = -Math.PI * r.entre(0.12, 0.88), v = fuerza * r.entre(0.45, 1.15), X = x + Math.cos(a) * v * u * (1 - u * 0.16), Y = y + Math.sin(a) * v * u + 760 * u * u; c.save(); c.translate(X, Y); c.rotate(u * r.entre(-9, 9)); c.scale(1, Math.cos(u * r.entre(7, 13))); c.fillStyle = r.uno(["#ff5c5c", "#ffc93c", "#4cc9f0", "#63c132", "#ff4d9e", "#ffffff"]); c.fillRect(-13, -8, 26, 16); c.restore(); }
}
// El taxi amarillo de lado, mirando a la derecha. (x, y): el centro de sus bajos. dentro: quien va asomado a las ventanas.
export function taxi(c, x, y, w, t, dentro) {
  const s = w / 900, bota = 5 * Math.sin(t * 22);
  c.save(); c.translate(x, y + bota * s); c.scale(s, s);
  e.objeto(c, (c) => {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-250, -220], [-170, -400], [120, -400], [240, -220]], 26), "#2b2f4a");
    if (dentro) { c.save(); c.beginPath(); c.rect(-700, -900, 1400, 680); c.clip(); dentro(c); c.restore(); }
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-440, -60], [-440, -215], [-270, -235], [262, -235], [440, -200], [440, -60]], 34), "#ffc93c");
    c.lineWidth = 26; c.lineCap = "round"; for (const [col, g] of [[e.color.contorno, 38], ["#ffc93c", 24]]) { c.strokeStyle = col; c.lineWidth = g; c.beginPath(); c.moveTo(-256, -230); c.lineTo(-172, -402); c.lineTo(122, -402); c.lineTo(246, -230); c.moveTo(-34, -402); c.lineTo(-34, -230); c.stroke(); }
    c.fillStyle = e.color.contorno; for (let i = 0; i < 22; i++) if (i % 2) c.fillRect(-430 + i * 39, -160, 39, 22); else c.fillRect(-430 + i * 39, -138, 39, 22);
    e.caja(c, -110, -468, 160, 58, 14, "#ffffff"); c.fillStyle = e.color.contorno; c.font = e.letra("fuerte", 46); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TAXI", -30, -436);
    e.pieza(c, (g) => p.ovalo(g, 418, -165, 22, 30), "#fff3b0", { grosor: 6 }); e.caja(c, -444, -196, 24, 60, 10, "#ff3b4e", { plano: true, grosor: 5 });
    for (const X of [-272, 268]) { e.bola(c, X, -48, 84, "#23233f"); e.bola(c, X, -48, 42, "metal", { grosor: 5 }); c.save(); c.translate(X, -48); c.rotate(t * 16); c.fillStyle = e.color.contorno; for (let i = 0; i < 5; i++) { c.rotate((Math.PI * 2) / 5); c.fillRect(-4, -36, 8, 18); } c.restore(); }
  });
  c.restore();
}
export function letrero(c, x, y, s, tam, { fondo = "#ffffff", color = "#1f1b3d", k = 1, ang = 0 } = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra("fuerte", tam); const w = c.measureText(s).width + tam * 0.9;
  e.objeto(c, (c) => { e.caja(c, -w / 2, -tam * 0.75, w, tam * 1.5, tam * 0.4, fondo); c.fillStyle = color; c.font = e.letra("fuerte", tam); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, tam * 0.05); });
  c.restore();
}
