// El bosque (que se ríe), Bruno con su mochila, el pánico, el pájaro y el mapa.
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
export const BRU = { ...BRUNO, ropa: "#ff7a3d", franja: "#ffd23f", pantalon: "#4c5a86" };
// Un árbol con cara. boca null y ojos 0 para los del fondo.
export function arbol(c, x, y, s, t, { cara = 1, boca = "risa", cejas = 0.3, mira = 0, miraY = 0, cierra = 0, col = "#4f9a5c", brazos = null, ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang + 0.012 * Math.sin(t * 1.6 + x)); c.scale(s, s); e.objeto(c, (c) => { if (brazos) for (const [q, b] of [[-1, brazos[0]], [1, brazos[1]]]) if (b) tira(c, [q * 60, -230, q * 130, -200 + b[1] * 0.2, b[0], b[1]], 34, "#8a5a34"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-90, 0); g.quadraticCurveTo(-56, -160, -66, -460); g.lineTo(66, -460); g.quadraticCurveTo(56, -160, 90, 0); g.closePath(); }, "#8a5a34"); for (const [a, b, r] of [[-130, -500, 130], [130, -500, 130], [0, -640, 170], [0, -500, 130]]) e.bola(c, a, b, r, col); }); if (cara) ojos(c, 0, -270, 0.72, t, { boca, cejas, mira, miraY, cierra }); c.restore(); }
export function bosque(c, t, { a = "#bfe6c4", b = "#8fcf9c", d = "#6fb884", suelo = "#a8895c", y = 1820, vx = 0, n = 1 } = {}) { c.fillStyle = a; c.fillRect(-1600, -1200, 4800, 4800); for (const [col, k, w, h, o] of [[b, 0.3, 200, 90, 0], [d, 0.6, 250, 110, 90]]) { c.fillStyle = col; for (let i = 0; i < 14; i++) { const x = ((i * w + o - vx * k) % (14 * w) + 14 * w) % (14 * w) - 900; c.fillRect(x - h / 4, 700, h / 2, y - 690); p.circulo(c, x, 800 + (i % 3) * 60, h * 1.15); c.fill(); } } c.fillStyle = suelo; c.fillRect(-1600, y, 4800, 2400); c.fillStyle = "#8f7248"; for (let i = 0; i < 12; i++) { const x = ((i * 240 - vx) % 2880 + 2880) % 2880 - 900; p.ovalo(c, x, y + 70 + (i % 3) * 70, 46, 12); c.fill(); } void n; }
export function mochila(c, x, y, s) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.caja(c, -80, -110, 160, 220, 44, "#3f8f5c"); e.caja(c, -56, 0, 112, 84, 20, "#5cb87a"); e.caja(c, -90, -140, 180, 50, 24, "#ffd23f"); c.restore(); }); }
export function movil(c, x, y, s, t, { ang = 0, dentro = null } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -150, -270, 300, 540, 40, "#2b2a45"); e.caja(c, -128, -240, 256, 480, 20, "#eaf6ff"); }); if (dentro) { c.save(); c.beginPath(); c.rect(-126, -238, 252, 476); c.clip(); dentro(c); c.restore(); } c.restore(); }
export function pajaro(c, x, y, s, t, { boca = "feliz", mira = -1, enamorado = 0, col = "#4c9aff" } = {}) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s * mira * -1, s); for (const q of [-20, 20]) tira(c, [q, 60, q, 106], 10, "#ff9a3d"); e.pieza(c, (g) => p.poligono(g, [[70, 10], [170, -40], [160, 40]]), "#2f78d8"); e.bola(c, 0, 0, 88, col); e.pieza(c, (g) => p.ovalo(g, 30, 14 , 46, 30, 0.3 + 0.4 * Math.sin(t * 14) * (enamorado ? 1 : 0.2)), "#2f78d8"); e.pieza(c, (g) => p.poligono(g, [[-76, -16], [-146, 0], [-76, 22]]), "#ffb52e"); c.restore(); }); ojos(c, x + 22 * mira * s, y - 28 * s, 0.6 * s, t, { boca: null, cierra: enamorado && Math.sin(t * 3) > 0 ? 1 : 0, mira: mira }); void boca; }
