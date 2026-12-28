// El andén, la vía, el túnel con el tren, la silueta del desconocido y la pinza larga.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
export * from "./accion.js";
import { texto, sombra, estallido, polvo, corazones, letrero, flecha } from "./accion.js";
const TINTA = "#1f1b3d";
export const { nora: NORA, teo: TEO, iris: IRIS, bruno: BRUNO, lola: LOLA, samir: SAMIR, abuelo: ABUELO } = p.GENTE;
// Ojos y boca para cualquier objeto. boca: feliz, risa, o, raya, mal o null.
export function ojos(c, x, y, s, t, { mira = 0, miraY = 0, boca = "feliz", cejas = 0, cierra = 0 } = {}) {
  c.save(); c.lineCap = "round"; c.strokeStyle = TINTA;
  for (const q of [-1, 1]) {
    const X = x + q * 50 * s;
    if (cierra) { c.lineWidth = 10 * s; c.beginPath(); c.arc(X, y - 6 * s, 24 * s, 0.3, 2.84); c.stroke(); } else { e.bola(c, X, y, 34 * s, "#fff", { grosor: 7 * s }); c.fillStyle = TINTA; p.circulo(c, X + 13 * s * mira, y + 13 * s * miraY, 15 * s); c.fill(); }
    if (cejas) { c.strokeStyle = TINTA; c.lineWidth = 12 * s; c.beginPath(); c.moveTo(X + q * 34 * s, y - 52 * s - 12 * s * cejas); c.lineTo(X - q * 24 * s, y - 52 * s + 12 * s * cejas); c.stroke(); }
  }
  const Y = y + 52 * s; c.strokeStyle = TINTA; c.lineWidth = 10 * s; c.beginPath();
  if (boca === "o") { p.ovalo(c, x, Y + 10 * s, 20 * s, 26 * s); c.fillStyle = "#7a1f3a"; c.fill(); c.stroke(); }
  else if (boca === "risa") { c.moveTo(x - 50 * s, Y - 6 * s); c.quadraticCurveTo(x, Y + 80 * s, x + 50 * s, Y - 6 * s); c.closePath(); c.fillStyle = "#7a1f3a"; c.fill(); c.stroke(); }
  else if (boca === "raya") { c.moveTo(x - 26 * s, Y); c.lineTo(x + 26 * s, Y); c.stroke(); }
  else if (boca === "mal") { c.arc(x, Y + 26 * s, 26 * s, Math.PI + 0.3, -0.3); c.stroke(); }
  else if (boca) { c.arc(x, Y - 6 * s, 28 * s, 0.2, 2.94); c.stroke(); }
  c.restore();
}
export const gente = (c, quien, op) => { const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { quien, ...op })); }); return r; };
// Una línea gorda con contorno: brazos, patas, cuerdas.
export function tira(c, pts, w, col) { for (const [q, W] of [[TINTA, w + 20], [col, w]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(pts[0], pts[1]); if (pts.length > 4) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else c.lineTo(pts[2], pts[3]); c.stroke(); } }
export const fondo = (c, a, b, y = 1700, s = "#0000") => { c.fillStyle = a; c.fillRect(-1600, -1200, 4800, 4400); c.fillStyle = b; for (let i = 0; i < 26; i++) c.fillRect(-1600 + i * 190, -1200, 95, 4400); if (s !== "#0000") { c.fillStyle = s; c.fillRect(-1600, y, 4800, 1800); } };
export const rayos = (c, t, a, b, y = 1100) => { c.fillStyle = a; c.fillRect(-900, -900, 2900, 3700); c.save(); c.translate(540, y); c.rotate(t * 0.12); c.fillStyle = b; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2300, i * 0.5236, i * 0.5236 + 0.26); c.closePath(); c.fill(); } c.restore(); };
export function bocadillo(c, x, y, s, tam, k, { col = "#ffffff", ang = 0, lado = -1 } = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra("fuerte", tam); const w = c.measureText(s).width + tam * 1.1, h = tam * 1.7; e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * 0.42); }, col); }); c.fillStyle = col; c.strokeStyle = TINTA; c.lineWidth = 9; c.beginPath(); c.moveTo(lado * (w / 2 - 80), h / 2 - 6); c.lineTo(lado * (w / 2 - 10), h / 2 + 46); c.lineTo(lado * (w / 2 - 34), h / 2 - 30); c.stroke(); c.fill(); c.font = e.letra("fuerte", tam); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = TINTA; c.fillText(s, 0, tam * 0.05); c.restore(); }
export const entra = (t, T, d = 0.18) => (t > T ? p.rebota(p.rango(t, T, T + d)) : 0);
export function movil(c, x, y, s, t, { ang = 0, dentro = null } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -150, -270, 300, 540, 40, "#2b2a45"); e.caja(c, -128, -240, 256, 480, 20, "#eaf6ff"); }); if (dentro) { c.save(); c.beginPath(); c.rect(-126, -238, 252, 476); c.clip(); dentro(c); c.restore(); } c.restore(); }
export const GUARDA = { ...BRUNO, ropa: "#ff8a1f", franja: "#f5ff5c" };
// El andén de frente: pared de azulejos, foso con los raíles, línea amarilla y suelo.
export function andana(c, x = 0) {
  c.fillStyle = "#d5e6f0"; c.fillRect(-900, -900, 2900, 3800); c.strokeStyle = "#bdd3e0"; c.lineWidth = 5; c.beginPath(); for (let y = 460; y < 1330; y += 74) { c.moveTo(-900, y); c.lineTo(2000, y); } for (let i = -7; i < 16; i++) { c.moveTo(i * 132 - (x % 132), 460); c.lineTo(i * 132 - (x % 132), 1330); } c.stroke();
  c.fillStyle = "#2f6fd0"; c.fillRect(-900, 700, 2900, 74); c.fillStyle = "#232140"; c.fillRect(-900, 1300, 2900, 360); c.fillStyle = "#4d4263"; for (let i = -7; i < 18; i++) c.fillRect(i * 120 - (x % 120), 1400, 58, 210);
  for (const y of [1420, 1550]) { c.fillStyle = "#1f1b3d"; c.fillRect(-900, y - 8, 2900, 40); c.fillStyle = "#aab2cc"; c.fillRect(-900, y, 2900, 22); }
  c.fillStyle = "#7c829e"; c.fillRect(-900, 1650, 2900, 60); c.fillStyle = "#ffd23f"; c.fillRect(-900, 1710, 2900, 56); c.fillStyle = "#b4b9cf"; c.fillRect(-900, 1766, 2900, 1200); c.fillStyle = "#a6abc4"; for (let i = -4; i < 9; i++) c.fillRect(i * 260 - (x % 260), 1766, 10, 1200);
}
// La vía de cerca: piedras, traviesas y raíles.
export function viaPla(c, ys = [1150, 1500, 1850]) { c.fillStyle = "#38344f"; c.fillRect(-900, -900, 2900, 3800); const q = p.azar("pedres"); for (let i = 0; i < 120; i++) { c.fillStyle = ["#4b4666", "#5a5478", "#2c2942"][i % 3]; p.ovalo(c, q.entre(-60, 1140), q.entre(520, 2200), q.entre(16, 38), q.entre(12, 26)); c.fill(); } for (let i = 0; i < 6; i++) { c.fillStyle = "#6a4f52"; c.fillRect(-10 + i * 210, 900, 88, 1300); c.fillStyle = "#574046"; c.fillRect(62 + i * 210, 900, 16, 1300); } for (const y of ys) { c.fillStyle = "#1f1b3d"; c.fillRect(-900, y - 36, 2900, 80); c.fillStyle = "#8d95b3"; c.fillRect(-900, y - 24, 2900, 54); c.fillStyle = "#d6dcee"; c.fillRect(-900, y - 24, 2900, 18); } }
export function pantalla(c) { c.fillStyle = "#eaf6ff"; c.fillRect(-140, -250, 280, 500); for (const [x, y, w, col] of [[-110, -200, 150, "#fff"], [-30, -110, 140, "#7dd3a0"], [-110, -20, 180, "#fff"], [-60, 70, 170, "#7dd3a0"]]) e.caja(c, x, y, w, 62, 26, col, { grosor: 5 }); }
export function silueta(c, x, suelo, alto, col = "#5a549c") { c.save(); c.translate(x, suelo); c.scale(alto / 1000, alto / 1000); c.fillStyle = col; p.circulo(c, 0, -720, 210); c.fill(); c.beginPath(); c.roundRect(-170, -560, 340, 360, 120); c.fill(); for (const q of [-1, 1]) { c.beginPath(); c.roundRect(q * 80 - 56, -260, 112, 260, 40); c.fill(); c.beginPath(); c.roundRect(q * 205 - 42, -530, 84, 300, 42); c.fill(); } c.restore(); }
// El túnel de frente, con los faros del tren creciendo (u de 0 a 1).
export function tunel(c, t, u, X = 540, Y = 1330) { c.fillStyle = "#1c1a36"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 6; i++) { const R = 1250 * Math.pow(0.68, i); c.fillStyle = ["#2f2c55", "#292650", "#242146", "#1f1c3d", "#1a1835", "#15132c"][i]; c.beginPath(); c.arc(X, Y, R, Math.PI, 0); c.lineTo(X + R, Y + R * 0.8); c.lineTo(X - R, Y + R * 0.8); c.closePath(); c.fill(); } c.strokeStyle = "#8d95b3"; c.lineWidth = 16; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(X + q * 30, Y + 90); c.lineTo(X + q * 420, Y + 1000); c.stroke(); } const s = 0.12 + 0.88 * u * u; for (const [R, a] of [[620, 0.12], [420, 0.18], [260, 0.25]]) { c.fillStyle = "rgba(255,240,170," + a + ")"; p.circulo(c, X, Y, R * s * (1 + 0.03 * Math.sin(t * 9))); c.fill(); } c.save(); c.translate(X, Y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -300, -380, 600, 720, 90, "#c9d2e6"); e.caja(c, -230, -300, 460, 250, 40, "#33406e"); e.caja(c, -300, 40, 600, 80, 6, "#2f6fd0"); }); for (const q of [-1, 1]) { e.bola(c, q * 190, 200, 72, "#fff6c2"); } c.restore(); }
export function tren(c, x) { for (let k = 0; k < 2; k++) { const X = x + k * 1330; e.objeto(c, (c) => { e.caja(c, X, 930, 1310, 690, 60, "#c9d2e6"); e.caja(c, X, 1380, 1310, 80, 4, "#2f6fd0", { grosor: 6 }); for (let i = 0; i < 4; i++) e.caja(c, X + 60 + i * 310, 1030, 250, 260, 24, i % 2 ? "#ffe9a8" : "#8fc3ea", { grosor: 7 }); }); } }
// La pinza larga: de la mano (x0, y0) a la punta (x1, y1). tanca: 0 abierta, 1 cerrada.
export function pinca(c, x0, y0, x1, y1, tanca = 0) { tira(c, [x0, y0, x1, y1], 22, "#ffd23f"); const a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x1, y1); c.rotate(a); for (const q of [-1, 1]) tira(c, [0, 0, 60, q * (70 - 34 * tanca), 110, q * (46 - 34 * tanca)], 18, "#ff5c5c"); c.restore(); }
export function dalt(c, x, y, t, s = 1) { for (const [i, q] of [[0, -1], [1, 0], [2, 1]]) { const k = 0.6 + 0.4 * Math.sin(t * 8 + i * 2); c.strokeStyle = "#ffe14d"; c.lineWidth = 14 * s; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(x + q * 90 * s, y - 40 * s); c.lineTo(x + q * 130 * s - 20 * k * s, y - 90 * s * k); c.lineTo(x + q * 130 * s + 26 * s, y - 110 * s * k); c.lineTo(x + q * 170 * s, y - 180 * s * k); c.stroke(); } }
