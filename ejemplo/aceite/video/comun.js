// Lo que sale en más de una escena: la cocina, la sartén, el fuego, la bola de fuego, la tapa, el vaso y el corte de la sartén.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

export const NORA = { ...p.GENTE.nora };
export const FOGON = { x: 770, y: 1250 };        // donde se apoya la sartén en la cocina
export const SUELO = 1640;                       // donde pisa la gente
const NEGRO = "#3a3f58";

// Llamas que salen de una línea de ancho w centrada en (x, y) y suben hasta h. fuerza: de 0 (nada) a 1.
export function llamas(c, x, y, w, h, t, { fuerza = 1, semilla = 1 } = {}) {
  if (fuerza <= 0.02) return;
  const capas = [["#ff4d3d", 1, 1], ["#ff9a2e", 0.76, 0.74], ["#ffe05c", 0.5, 0.46]];
  capas.forEach(([color, ka, kh], j) => {
    const n = 5, W = w * ka, H = h * kh * fuerza;
    const camino = (g) => {
      g.beginPath(); g.moveTo(x - W / 2, y);
      for (let i = 0; i < n; i++) {
        const x0 = x - W / 2 + (W * i) / n, x1 = x0 + W / n, m = 1 - Math.abs((i + 0.5) / n - 0.5) * 1.25;
        const punta = H * m * (0.8 + 0.28 * Math.sin(t * (8 + i) + i * 2.1 + semilla + j)), dx = 26 * Math.sin(t * 6 + i * 1.7 + semilla);
        g.bezierCurveTo(x0 - 12, y - punta * 0.45, x0 + W / n / 2 + dx - 10, y - punta * 0.6, x0 + W / n / 2 + dx, y - punta);
        g.bezierCurveTo(x0 + W / n / 2 + dx + 14, y - punta * 0.55, x1 + 8, y - punta * 0.4, x1, y - (i < n - 1 ? H * 0.16 : 0));
      }
      g.quadraticCurveTo(x, y + 26, x - W / 2, y); g.closePath();
    };
    e.pieza(c, camino, color, { plano: true, sinBorde: j > 0 });
  });
}

// La bola de fuego: bultos que se hinchan desde (x, y). r: su radio.
export function bola(c, x, y, r, t) {
  if (r < 4) return;
  [["#ff4d3d", 1], ["#ff9a2e", 0.76], ["#ffe05c", 0.5], ["#fff6cf", 0.24]].forEach(([color, k], j) => {
    e.pieza(c, (g) => {
      g.beginPath();
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * Math.PI * 2 + t * (j % 2 ? 0.6 : -0.5), R = r * k * (0.62 + 0.07 * Math.sin(t * 9 + i * 2.3 + j)), b = r * k * 0.36;
        g.moveTo(x + Math.cos(a) * R + b, y + Math.sin(a) * R); g.arc(x + Math.cos(a) * R, y + Math.sin(a) * R, b, 0, Math.PI * 2);
      }
      g.moveTo(x + r * k * 0.66, y); g.arc(x, y, r * k * 0.66, 0, Math.PI * 2);
    }, color, { plano: true, sinBorde: j > 0 });
  });
}

// La sartén de lado: (x, y) es el centro de su base, w su ancho. El mango va a la derecha. fuego: de 0 a 1.
export function sarten(c, x, y, w, t, { fuego = 0, alto = 1 } = {}) {
  const h = w * 0.24;
  llamas(c, x, y - h + 8, w * 0.9, w * 1.25 * alto, t, { fuerza: fuego });
  e.objeto(c, (c) => {
    e.caja(c, x + w * 0.42, y - h + 2, w * 0.62, 34, 17, "#7a4a35");
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - w * 0.54, y - h); g.lineTo(x + w * 0.54, y - h); g.lineTo(x + w * 0.43, y - 16); g.quadraticCurveTo(x + w * 0.42, y, x + w * 0.36, y); g.lineTo(x - w * 0.36, y); g.quadraticCurveTo(x - w * 0.42, y, x - w * 0.43, y - 16); g.closePath(); }, NEGRO);
    e.caja(c, x - w * 0.57, y - h - 14, w * 1.14, 26, 13, "#565c7d", { plano: true });
  });
}

// La tapa, con (x, y) en el centro de su borde de abajo.
export function tapa(c, x, y, w, ang = 0) {
  e.objeto(c, (c) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(-w / 2, 0); g.bezierCurveTo(-w * 0.42, -w * 0.3, w * 0.42, -w * 0.3, w / 2, 0); g.closePath(); }, "metal");
    e.caja(c, -w * 0.54, -10, w * 1.08, 26, 13, "#8d97b4", { plano: true });
    e.caja(c, -30, -w * 0.225 - 40, 60, 46, 20, NEGRO);
    c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(-w * 0.32, -w * 0.09); c.quadraticCurveTo(-w * 0.22, -w * 0.17, -w * 0.08, -w * 0.185); c.stroke();
    c.restore();
  });
}

// Un vaso de agua de alto h con (x, y) en su centro. lleno: de 0 a 1. ang: cuánto se inclina.
export function vaso(c, x, y, h, { lleno = 0.75, ang = 0 } = {}) {
  const w = h * 0.68, forma = (g) => { g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w * 0.38, h / 2 - 8); g.quadraticCurveTo(w * 0.36, h / 2, w * 0.28, h / 2); g.lineTo(-w * 0.28, h / 2); g.quadraticCurveTo(-w * 0.36, h / 2, -w * 0.38, h / 2 - 8); g.closePath(); };
  e.objeto(c, (c) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    e.pieza(c, forma, "#e4f5ff", { plano: true });
    c.save(); forma(c); c.clip(); c.rotate(-ang); c.fillStyle = "#3aa0ff"; c.fillRect(-h, h / 2 - h * lleno, h * 2, h * 2); c.fillStyle = "#8fd0ff"; c.fillRect(-h, h / 2 - h * lleno, h * 2, 14); c.restore();
    c.restore();
  });
}

// La cocina entera: pared de azulejos, ventana, estante, campana, encimera con el fogón en FOGON y suelo.
// luz: de 0 a 1, el resplandor del fuego en la pared. mando: el giro del mando del fogón, en radianes.
export function cocina(c, t, { luz = 0, mando = 0 } = {}) {
  c.fillStyle = "#57c7b8"; c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#4bb8aa"; for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) if ((i + j) % 2) c.fillRect(-600 + i * 190, 560 + j * 80, 182, 72);
  c.fillStyle = "#7ad9cb"; c.fillRect(-600, 540, 2300, 16);
  if (luz > 0) { const g = c.createRadialGradient(FOGON.x, 1000, 60, FOGON.x, 1000, 900); g.addColorStop(0, p.alfa("#ffb03a", 0.85 * luz)); g.addColorStop(1, p.alfa("#ff7a2e", 0)); c.fillStyle = g; c.fillRect(-600, -400, 2300, 2700); }
  // la ventana, con su cielo y sus cortinas
  e.caja(c, 60, 560, 330, 330, 18, "claro", { plano: true });
  c.fillStyle = "#8fdcff"; c.fillRect(84, 584, 282, 282);
  p.nube(c, 180 + ((t * 9) % 60), 700, 150, 66); c.fillStyle = "#ffffff"; c.fill();
  c.fillStyle = "#6cc76a"; c.beginPath(); c.ellipse(225, 880, 190, 70, 0, Math.PI, 0); c.fill();
  c.fillStyle = "#ffffff"; c.fillRect(217, 584, 16, 282);
  for (const l of [0, 1]) e.pieza(c, (g) => { const x = l ? 402 : 48, s = l ? -1 : 1; g.beginPath(); g.moveTo(x, 548); g.lineTo(x + s * 120, 548); g.quadraticCurveTo(x + s * (104 + 6 * Math.sin(t * 2)), 700, x + s * 26, 780); g.lineTo(x, 780); g.closePath(); }, "acento");
  // la campana
  e.pieza(c, (g) => p.poligonoRedondo(g, [[690, 200], [850, 200], [850, 540], [1010, 660], [530, 660], [690, 540]], 12), "metal");
  // la encimera, el horno y sus mandos
  e.caja(c, 470, FOGON.y + 34, 1000, 420, 12, "#f5efe2");
  e.caja(c, 440, FOGON.y, 1060, 46, 14, "#8a5a44");
  e.caja(c, FOGON.x - 220, FOGON.y + 46, 440, 390, 14, "#5d6588");
  e.caja(c, FOGON.x - 170, FOGON.y + 170, 340, 190, 20, "#2b2f4a", { plano: true });
  e.caja(c, FOGON.x - 150, FOGON.y + 138, 300, 20, 10, "metal", { plano: true });
  for (let i = 0; i < 4; i++) { const x = FOGON.x - 150 + i * 100, y = FOGON.y + 90; e.bola(c, x, y, 26, "claro", { plano: true }); c.save(); c.translate(x, y); c.rotate(i === 1 ? mando : 0); c.fillStyle = e.color.contorno; c.fillRect(-4, -22, 8, 20); c.restore(); }
  e.caja(c, FOGON.x - 130, FOGON.y - 12, 260, 14, 7, NEGRO, { plano: true });
  // el suelo
  c.fillStyle = "#f0b27a"; c.fillRect(-600, 1580, 2300, 900);
  c.fillStyle = "#e29f66"; for (let i = -3; i < 9; i++) p.poligono(c, [[540 + (i - 3) * 230, 1580], [540 + (i - 3) * 230 + 14, 1580], [540 + (i - 3) * 420 + 20, 2400], [540 + (i - 3) * 420, 2400]]), c.fill();
}
export const sombra = (c, x, y, w) => { c.fillStyle = "rgba(31,27,61,0.22)"; p.ovalo(c, x, y, w, w * 0.16); c.fill(); };

// La sartén cortada por la mitad, enorme, llena de aceite ardiendo. FONDO: la y del fondo por dentro; ARRIBA: la del aceite.
export const CORTE = { izq: 90, der: 990, arriba: 820, fondo: 1330 };
export function corte(c, t, { calor = 0, llama = 1 } = {}, dentro = () => {}) {
  const { izq, der, arriba, fondo } = CORTE;
  c.fillStyle = "#4a2466"; c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#5a2f7a"; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(540, 1100, 1500 - i * 190, 1300 - i * 170, 0, 0, Math.PI * 2); if (i % 2 === 0) { c.fillStyle = i % 4 ? "#6d3a8a" : "#5a2f7a"; c.fill(); } }
  llamas(c, 540, arriba + 10, 880, 300, t, { fuerza: llama });
  const hueco = (g) => { g.beginPath(); g.moveTo(izq, arriba); for (let i = 0; i <= 18; i++) g.lineTo(izq + ((der - izq) * i) / 18, arriba + 9 * Math.sin(i * 1.1 + t * 5)); g.lineTo(der - 50, fondo - 60); g.quadraticCurveTo(der - 60, fondo, der - 130, fondo); g.lineTo(izq + 130, fondo); g.quadraticCurveTo(izq + 60, fondo, izq + 50, fondo - 60); g.closePath(); };
  e.pieza(c, (g) => { g.beginPath(); g.moveTo(izq - 60, arriba - 110); g.lineTo(izq - 10, arriba - 110); g.lineTo(izq + 46, fondo - 50); g.quadraticCurveTo(izq + 56, fondo + 6, izq + 130, fondo + 6); g.lineTo(der - 130, fondo + 6); g.quadraticCurveTo(der - 56, fondo + 6, der - 46, fondo - 50); g.lineTo(der + 10, arriba - 110); g.lineTo(der + 60, arriba - 110); g.lineTo(der + 2, fondo + 10); g.quadraticCurveTo(der - 20, fondo + 74, der - 110, fondo + 74); g.lineTo(izq + 110, fondo + 74); g.quadraticCurveTo(izq + 20, fondo + 74, izq - 2, fondo + 10); g.closePath(); }, NEGRO);
  c.save(); hueco(c); c.fillStyle = "#ffb52e"; c.fill(); c.clip();
  c.fillStyle = "#ffcd5c"; c.fillRect(0, arriba - 20, 1080, 60);
  const g = c.createLinearGradient(0, fondo - 260, 0, fondo); g.addColorStop(0, "rgba(255,60,40,0)"); g.addColorStop(1, p.alfa("#ff3b2e", 0.25 + 0.65 * calor)); c.fillStyle = g; c.fillRect(0, fondo - 260, 1080, 280);
  for (let i = 0; i < 16; i++) { const u = (t * 0.35 + i * 0.137) % 1; p.circulo(c, 170 + ((i * 173) % 740) + 12 * Math.sin(t * 3 + i), fondo - 20 - u * 470, 7 + (i % 3) * 5); c.fillStyle = "rgba(255,240,180,0.55)"; c.fill(); }
  c.restore();
  dentro(hueco);
  // el fogón, debajo
  llamas(c, 540, fondo + 330, 640, 230, t + 5, { fuerza: 0.9, semilla: 7 });
}
// Una gota de agua gorda de radio r con cara: así se la sigue mientras baja.
export function agua(c, x, y, r, t, { susto = 0 } = {}) {
  e.objeto(c, (c) => {
    e.pieza(c, (g) => { g.save(); g.translate(x, y); g.scale(1 + 0.05 * Math.sin(t * 9), 1 - 0.05 * Math.sin(t * 9)); p.gota(g, 0, 0, r); g.restore(); }, "principal");
    for (const l of [-1, 1]) { e.bola(c, x + l * r * 0.34, y + r * 0.05, r * 0.24, "claro", { plano: true, grosor: 5 }); p.circulo(c, x + l * r * 0.34, y + r * 0.1, r * (0.13 - 0.05 * susto)); c.fillStyle = e.color.contorno; c.fill(); }
    p.ovalo(c, x, y + r * 0.48, r * (0.1 + 0.05 * susto), r * (0.05 + 0.16 * susto)); c.fillStyle = e.color.contorno; c.fill();
  });
}
