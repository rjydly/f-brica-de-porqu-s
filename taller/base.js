import * as p from "#pincel";
import { estilo as e } from "#estilo";
export * from "./accion.js";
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
