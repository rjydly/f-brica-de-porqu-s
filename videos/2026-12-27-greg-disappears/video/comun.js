// Greg y la estrella (a 750 de distancia, para que el punto ciego caiga encima), los ojos gigantes, el cerebro pintor y el pulpo.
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
export const GREG = { ...TEO, ropa: "#ff8a3d", franja: "#fff3d6", pantalon: "#3a6fd8" };
export const PLA = "#9ddcf5";
export const pla = (c) => { c.fillStyle = PLA; c.fillRect(-900, -900, 2900, 3800); };
// Greg y la estrella de la prueba: siempre en el mismo sitio y sobre un color liso. Greg cabe entero en el punto ciego.
export function greg(c, t, op = {}) { return gente(c, GREG, { x: 885, suelo: 1000, alto: 350, pose: "saluda", cara: "contento", mira: -0.6, t, ...op }); }
export function estel(c, x, y, s, t, { cara = null, compte = -1, cejas = 0, mira = 0 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); if (compte >= 0) { c.lineCap = "round"; for (const [col, w, k] of [["rgba(31,27,61,0.18)", 14, 1], ["#ff5c5c", 14, compte]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(0, 0, 104, -1.571, -1.571 + 6.283 * k); c.stroke(); } } c.save(); c.rotate(0.1 * Math.sin(t * 3)); const z = 1 + 0.05 * Math.sin(t * 6); c.scale(z, z); e.objeto(c, (c) => e.pieza(c, (g) => p.estrella(g, 0, 0, 5, 80, 40), "#ffd23f")); if (cara) ojos(c, 0, -2, 0.42, t, { boca: cara, cejas, mira }); c.restore(); c.restore(); }
// Un ojo gigante, con párpado. obre: 1 abierto, 0 cerrado.
export function ull(c, x, y, R, t, { obre = 1, mira = 0, miraY = 0, iris = "#4f9df0", cella = 0, forat = 0, lado = 1 } = {}) { c.save(); c.translate(x, y); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 0, 0, R * 1.16, R * 1.1), "#ffd2b0"); if (obre > 0.5) e.bola(c, 0, 0, R, "#fff"); }); if (obre > 0.5) { c.save(); c.beginPath(); p.ovalo(c, 0, 0, R, R); c.clip(); const X = mira * R * 0.36, Y = miraY * R * 0.36; c.fillStyle = iris; p.circulo(c, X, Y, R * 0.52); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, X, Y, R * 0.28); c.fill(); c.fillStyle = "#fff"; p.circulo(c, X - R * 0.16, Y - R * 0.18, R * 0.1); c.fill(); if (forat > 0) { c.fillStyle = "#1f1b3d"; p.circulo(c, R * 0.6 * lado, R * 0.3, R * 0.26 * forat); c.fill(); } c.fillStyle = "#ffd2b0"; const q = R * 2 * (1 - obre); if (q > 2) c.fillRect(-R, -R, 2 * R, q); c.restore(); } else { c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; c.lineWidth = R * 0.1; c.beginPath(); c.arc(0, -R * 0.2, R * 0.78, 0.35, 2.8); c.stroke(); for (let i = 0; i < 4; i++) { const a = 0.75 + i * 0.55; c.beginPath(); c.moveTo(Math.cos(a) * R * 0.78, -R * 0.2 + Math.sin(a) * R * 0.78); c.lineTo(Math.cos(a) * R * 1.0, -R * 0.2 + Math.sin(a) * R * 1.0); c.stroke(); } } c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; c.lineWidth = R * 0.16; c.beginPath(); c.moveTo(-R * 0.7, -R * 1.42 - cella * lado * R * 0.18); c.quadraticCurveTo(0, -R * 1.62, R * 0.7, -R * 1.42 + cella * lado * R * 0.18); c.stroke(); c.restore(); }
export function rodet(c, x, y, ang, col, s = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -14, 40, 28, 190, 10, "#ff5c5c"); e.caja(c, -110, -50, 220, 100, 26, col); }); c.restore(); }
export function cervell(c, x, y, s, t, { boca = "feliz", cejas = 0, mira = 0, miraY = 0, gorra = 1 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(0.03 * Math.sin(t * 5)); e.objeto(c, (c) => e.pieza(c, (g) => p.nube(g, 0, 0, 520, 380), "#ff9ec2")); c.strokeStyle = "#d9608f"; c.lineWidth = 12; c.lineCap = "round"; for (const [a, b, d] of [[-170, -70, 1], [150, -80, -1], [-190, 60, -1], [185, 50, 1], [0, -130, 1]]) { c.beginPath(); c.arc(a, b, 34, d > 0 ? 0.4 : 3.6, d > 0 ? 3.4 : 6.4); c.stroke(); } ojos(c, 0, 0, 1.7, t, { boca, cejas, mira, miraY }); if (gorra) e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-150, -150], [0, -300], [150, -150]], 10), "#fff6dc"); e.caja(c, -180, -170, 360, 50, 12, "#fff6dc"); }); c.restore(); }
