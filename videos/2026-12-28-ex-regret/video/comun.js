// Lola y su móvil, la abuela, el primo, el gimnasio, la parada, la planta, la cama a las dos y el corazón fatal.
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
export const AVIA = { ...NORA, colorPelo: "#cfc9dc", gafas: true, ropa: "#a895ff", franja: "#fff" };
export const COSI = { ...IRIS, ropa: "#ffd23f" };
export const EX = SAMIR;
export function cor(c, x, y, s, col = "#ff3b6b") { if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 90); g.bezierCurveTo(-150, -10, -100, -120, 0, -50); g.bezierCurveTo(100, -120, 150, -10, 0, 90); g.closePath(); }, col)); c.restore(); }
// La foto de la playa: cielo, mar, arena y el ex saludando.
export function platja(c, x, y, W, H, t, o = {}) { c.save(); c.beginPath(); c.rect(x, y, W, H); c.clip(); c.fillStyle = "#9fdcff"; c.fillRect(x, y, W, H); c.fillStyle = "#ffd23f"; p.circulo(c, x + W * 0.82, y + H * 0.18, W * 0.1); c.fill(); c.fillStyle = "#3fa9d8"; c.fillRect(x, y + H * 0.5, W, H); c.fillStyle = "#ffe0a3"; c.fillRect(x, y + H * 0.7, W, H); gente(c, EX, { x: x + W * 0.45, suelo: y + H * 0.97, alto: H * 0.82, pose: "saluda", cara: "contento", t, ...o }); c.restore(); }
export function sopar(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 0, 0, 230, 90), "#fff"); e.pieza(c, (g) => p.ovalo(g, 0, -10, 160, 56), "#e2ecff"); }); for (let i = 0; i < 7; i++) tira(c, [-110 + i * 26, -10 - (i % 3) * 10, -60 + i * 22, -70 - (i % 2) * 14, 0 + i * 18, -14], 15, i % 2 ? "#ffd27a" : "#ffc04d"); e.bola(c, -30, -64, 30, "#c95a3a"); e.bola(c, 36, -56, 26, "#c95a3a"); c.restore(); }
export function habitacio(c, { x = 0 } = {}) { c.fillStyle = "#ffd3e2"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#ffc7da"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190 - x, -900, 95, 2800); c.fillStyle = "#c98a6a"; c.fillRect(-900, 1880, 2900, 1300); c.fillStyle = "#b87a5c"; c.fillRect(-900, 1880, 2900, 14); e.objeto(c, (c) => { e.caja(c, 740 - x, 1000, 250, 300, 14, "#fff"); e.caja(c, 764 - x, 1024, 202, 252, 6, "#9fdcff"); }); }
