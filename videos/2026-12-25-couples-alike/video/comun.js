// La pareja idéntica, los abuelos, las fotos, el espejo, la chaqueta y el perro del flequillo.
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
// La pareja idéntica: misma cara, misma chaqueta. ELLA solo cambia en el lazo.
export const EL = { ...TEO, ropa: "#ffb52e", franja: "#fff3cf", pantalon: "#3f4c9c", gafas: true };
export const ELLA = { ...EL };
export function lazo(c, r, col = "#ff5c8a") { const [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => p.poligonoRedondo(g, [[x + R * 0.55, y - R * 0.92], [x + R * 0.55 + q * R * 0.42, y - R * 1.2], [x + R * 0.55 + q * R * 0.42, y - R * 0.66]], 10), col); e.bola(c, x + R * 0.55, y - R * 0.93, R * 0.13, col); }); }
export const cana = (Q) => ({ ...Q, colorPelo: "#e6e8f2" });
// Arrugas que se dibujan (k de 0 a 1) en una cabeza de frente.
export function arrugas(c, r, k) { const [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x, y); c.strokeStyle = "rgba(60,28,20,0.55)"; c.lineWidth = R * 0.045; c.lineCap = "round"; const L = (a, b, m, z, q) => { if (k <= q) return; const u = Math.min(1, (k - q) * 4); c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + m) / 2, (b + z) / 2 + R * 0.06, p.mezcla(a, m, u), p.mezcla(b, z, u)); c.stroke(); }; for (const s of [-1, 1]) { L(s * R * 0.7, R * 0.02, s * R * 0.88, -R * 0.08, 0); L(s * R * 0.7, R * 0.1, s * R * 0.89, R * 0.1, 0.2); L(s * R * 0.7, R * 0.18, s * R * 0.86, R * 0.27, 0.4); L(s * R * 0.42, R * 0.4, s * R * 0.5, R * 0.68, 0.6); } L(-R * 0.26, -R * 0.5, R * 0.26, -R * 0.5, 0.7); c.restore(); }
export function sala(c, t, { a = "#ffd9b0", b = "#ffcf9e", y = 1830, col = "#c98a5c" } = {}) { fondo(c, a, b, y, col); e.objeto(c, (c) => { e.caja(c, 70, 980, 230, 300, 14, "#8a5a34"); e.caja(c, 92, 1002, 186, 256, 8, "#8fdcff"); e.caja(c, 860, 1040, 300, 240, 14, "#8a5a34"); e.caja(c, 882, 1062, 256, 196, 8, "#ffe27a"); }); }
export function sofa(c, x, y, s = 1, col = "#5cb8a0") { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -430, -470, 860, 390, 90, col); for (const q of [-400, 340]) e.caja(c, q, -30, 60, 50, 10, "#8a5a34"); e.caja(c, -430, -210, 860, 200, 50, col); for (const q of [-1, 1]) e.caja(c, q * 440 - 80, -320, 160, 310, 70, col); }); c.restore(); }
// Una foto con marco: dentro(c) dibuja en 200x260, centro (0,0).
export function foto(c, x, y, s, ang, dentro, { marco = "#fff", col = "#bfe4ff" } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -130, -150, 260, 320, 12, marco)); c.save(); c.beginPath(); c.rect(-108, -128, 216, 236); c.clip(); c.fillStyle = col; c.fillRect(-120, -140, 240, 260); dentro(c); c.restore(); c.strokeStyle = TINTA; c.lineWidth = 8; c.strokeRect(-108, -128, 216, 236); c.restore(); }
// Dos caras juntas, para las fotos.
export const pareja = (A, B, t, op = {}) => (c) => { gente(c, A, { x: -52, suelo: 330, alto: 420, pose: "quieto", cara: "feliz", t, ...op }); gente(c, B, { x: 52, suelo: 330, alto: 420, pose: "quieto", cara: "feliz", t, ...op }); };
export function perro(c, x, y, s, t, { boca = "feliz", mira = 0, cierra = 0, col = "#c98a4a", pelo = "#7a3f26" } = {}) { const w = Math.sin(t * 13); c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { tira(c, [130, -80, 220, -130, 230, -210 + 30 * w], 34, col); e.pieza(c, (g) => p.ovalo(g, 0, -120, 150, 130), col); for (const q of [-70, 70]) e.pieza(c, (g) => p.ovalo(g, q, -14, 48, 26), col); }); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, q * 142, -290 + 6 * w, 46, 110, q * 0.16), pelo); e.bola(c, 0, -320, 140, col); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-144, -330); g.quadraticCurveTo(-150, -486, 0, -486); g.quadraticCurveTo(150, -486, 144, -330); g.quadraticCurveTo(0, -396, -144, -330); g.closePath(); }, pelo); e.pieza(c, (g) => p.ovalo(g, 0, -262, 66, 50), "#ffe9cc"); e.pieza(c, (g) => p.ovalo(g, 0, -290, 26, 18), TINTA); }); ojos(c, 0, -330, 0.95, t, { boca: null, mira, cierra }); c.strokeStyle = TINTA; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(-34, -252); c.quadraticCurveTo(0, boca === "feliz" ? -222 : -250, 34, -252); c.stroke(); if (boca === "feliz") { e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 0, -212, 20, 30), "#ff8fa8")); } c.restore(); }
export function chaqueta(c, x, y, s, t, { boca = "mal", cejas = -0.7, mira = 0, brazos = 0 } = {}) { const w = Math.sin(t * 6); c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { for (const q of [-1, 1]) tira(c, brazos ? [q * 200, -330, q * 330, -400, q * 300, -590 + 16 * w] : [q * 200, -330, q * 290, -180, q * 270, -20 + 8 * w * q], 110, "#ffb52e"); e.caja(c, -230, -430, 460, 440, 70, "#ffb52e"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-130, -440); g.quadraticCurveTo(0, -500, 130, -440); g.lineTo(70, -380); g.quadraticCurveTo(0, -410, -70, -380); g.closePath(); }, "#e08a1a"); e.caja(c, -10, -390, 20, 390, 6, "#c9cfe0"); }); c.fillStyle = "#fff3cf"; c.fillRect(-224, -120, 212, 56); c.fillRect(12, -120, 212, 56); ojos(c, 0, -290, 1.6, t, { boca, cejas, mira }); c.restore(); }
