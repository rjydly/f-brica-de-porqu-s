// La habitación de Nora con el móvil, el corte de la cabeza con las dos ondas, el cine, el laboratorio de voces y el sofá de la abuela.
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
export const JO = { ...NORA };
export const AVIA = { ...NORA, pelo: "mono", colorPelo: "#cfc9dc", gafas: true, ropa: "#a895ff", franja: "#fff", pantalon: "#7a68d0" };
export const MINI = { ...NORA, ropa: "#8fe05c", franja: "#fff", gorro: "lana", colorGorro: "#ff5c8a", tinte: ["#ff8a8a", 0.12] };
export const TRAILER = { ...NORA, ropa: "#1f1b3d", franja: "#ffd23f", pantalon: "#1f1b3d" };
export function habita(c, t, { a = "#ffb3a0", b = "#fbaa96", x = 0 } = {}) { fondo(c, a, b, 2040, "#c9705c"); e.objeto(c, (c) => { e.caja(c, 90 - x, 1010, 240, 300, 14, "#fff"); e.caja(c, 760 - x, 1060, 230, 26, 8, "#a8703c"); e.caja(c, 790 - x, 930, 40, 130, 6, "#4c8dff"); e.caja(c, 836 - x, 950, 40, 110, 6, "#ffd23f"); e.caja(c, 882 - x, 920, 40, 140, 6, "#2fae6b"); }); c.fillStyle = "#8fd0f0"; c.fillRect(108 - x, 1028, 204, 264); c.fillStyle = "#fff"; c.fillRect(204 - x, 1028, 12, 264); }
// Barras de una nota de voz. on: cuánto se mueven. u: lo ya oído (0..1).
export function ona(c, x, y, w2, h, t, { n = 22, col = "#4c8dff", col2 = "#c3c8dc", u = 1, on = 1 } = {}) { const q = p.azar("ona" + n); for (let i = 0; i < n; i++) { const b = q.entre(0.25, 1) * (1 - on * 0.35 + on * 0.35 * Math.sin(t * 9 + i * 1.7)); c.fillStyle = i / n < u ? col : col2; const W = w2 / n * 0.56, X = x - w2 / 2 + (i + 0.5) * w2 / n, H = Math.max(12, h * b); c.beginPath(); c.roundRect(X - W / 2, y - H / 2, W, H, W / 2); c.fill(); } }
export function arcs(c, x, y, t, { col = "#ffd23f", dir = 1, n = 4, r0 = 60, pas = 70, w = 16, ob = 0.7 } = {}) { c.lineCap = "round"; for (let i = 0; i < n; i++) { const q = (t * 1.1 + i / n) % 1; c.globalAlpha = Math.sin(q * 3.14); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r0 + q * n * pas, (dir > 0 ? 0 : 3.1416) - ob, (dir > 0 ? 0 : 3.1416) + ob); c.stroke(); } c.globalAlpha = 1; }
export function nota(c, x, y, s, t, { u = 1, col = "#8fe05c", ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -300, -70, 600, 140, 60, col)); c.fillStyle = "#fff"; p.circulo(c, -230, 0, 44); c.fill(); c.fillStyle = "#1f1b3d"; p.poligono(c, [[-244, -24], [-208, 0], [-244, 24]]); c.fill(); ona(c, 50, 0, 430, 90, t, { n: 18, col: "#1f1b3d", col2: "rgba(31,27,61,0.3)", u, on: 0.5 }); c.restore(); }
// El cráneo de Nora en corte: cara de perfil muy sencilla con hueso, oído y vibración dentro.
export function crani(c, x, y, s, t, { os = 1 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-140, 260], [90, 260], [120, 500], [-190, 500]], 30), "#ff7a3d"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-250, -40); g.quadraticCurveTo(-250, -330, 20, -330); g.quadraticCurveTo(260, -320, 262, -80); g.lineTo(300, 10); g.quadraticCurveTo(310, 40, 268, 46); g.lineTo(262, 110); g.quadraticCurveTo(262, 230, 130, 236); g.lineTo(70, 244); g.lineTo(70, 330); g.lineTo(-130, 330); g.lineTo(-140, 200); g.quadraticCurveTo(-250, 110, -250, -40); g.closePath(); }, "#ffd2b0"); }); const v = os ? 7 * Math.sin(t * 34) : 0; c.save(); c.translate(v, 0); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-200, -50); g.quadraticCurveTo(-200, -280, 10, -280); g.quadraticCurveTo(210, -270, 212, -70); g.quadraticCurveTo(214, 20, 180, 40); g.lineTo(180, 170); g.quadraticCurveTo(160, 200, 90, 190); g.lineTo(60, 110); g.lineTo(-90, 110); g.quadraticCurveTo(-200, 80, -200, -50); g.closePath(); }, "#fffaf0"); }); c.fillStyle = "#3a3358"; p.ovalo(c, 120, -50, 52, 58); c.fill(); c.fillStyle = "#c9c0dc"; for (let i = 0; i < 4; i++) { c.fillRect(82 + i * 25, 90, 8, 46); } c.restore(); e.objeto(c, (c) => e.bola(c, -70, 10, 56, "#ffb98f")); c.strokeStyle = "#1f1b3d"; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); c.arc(-70, 10, 26, 0.6, 5); c.stroke(); c.restore(); }
export function auric(c, h, col = "#ff5c8a") { const [x, y] = h.cabeza, R = h.radio; c.strokeStyle = "#1f1b3d"; c.lineWidth = 40; c.beginPath(); c.arc(x, y, R * 1.12, 3.35, 6.07); c.stroke(); c.strokeStyle = col; c.lineWidth = 22; c.beginPath(); c.arc(x, y, R * 1.12, 3.35, 6.07); c.stroke(); e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, x + q * R * 1.08 - 32, y - 36, 64, 116, 28, col); }); }
export function telefon(c, x, y, s, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -42, -78, 84, 156, 18, "#2b2a45")); c.restore(); }
export function sofa(c, y = 2050, col = "#d9705a") { e.objeto(c, (c) => { e.caja(c, 70, y - 560, 940, 500, 80, col); e.caja(c, 20, y - 340, 160, 340, 56, col); e.caja(c, 900, y - 340, 160, 340, 56, col); e.caja(c, 150, y - 210, 780, 190, 30, "#e88a72"); }); }
