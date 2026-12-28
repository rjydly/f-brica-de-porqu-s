// El apartamento de noche, la oscuridad con el círculo de la linterna, el reloj con lente, el detector, el cargador y la ducha.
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
// El apartamento: pared cálida, cama, mesita con el reloj, cuadro y cortina. obre: cortina abierta (1) o cerrada (0).
export function pis(c, t, { obre = 0, ull = 0 } = {}) {
  c.fillStyle = "#f3d9b8"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#ecd0ab"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2800); c.fillStyle = "#b98a62"; c.fillRect(-900, 1850, 2900, 1300); c.fillStyle = "#a87a54"; for (let i = 0; i < 4; i++) c.fillRect(-900, 1920 + i * 90, 2900, 8);
  e.objeto(c, (c) => { e.caja(c, 40, 960, 330, 470, 14, "#fff"); e.caja(c, 66, 986, 278, 418, 6, "#9fdcff"); }); for (const [x, q] of [[30, 1], [380, -1]]) { const W = p.mezcla(180, 70, obre); e.objeto(c, (c) => e.caja(c, q > 0 ? x - 20 : x - W + 20, 930, W, 560, 18, "#ff8f6b")); } tira(c, [-10, 925, 420, 925], 18, "#8a5a44");
  e.objeto(c, (c) => { e.caja(c, 470, 1000, 220, 190, 10, "#8a5a44"); e.caja(c, 492, 1022, 176, 146, 4, "#7dd3a0"); });
  e.objeto(c, (c) => { e.caja(c, 730, 1430, 620, 480, 50, "#8a5a44"); e.caja(c, 760, 1540, 380, 150, 60, "#fff"); e.caja(c, 730, 1640, 620, 270, 40, "#4cc9f0"); }); e.objeto(c, (c) => { e.caja(c, 480, 1640, 210, 270, 14, "#a87a54"); e.bola(c, 585, 1770, 15, "#ffd23f"); }); rellotge(c, 585, 1640, 0.6, t, ull);
}
// El reloj de la mesita, con una lente escondida en el 0. ull: brillo de la lente.
export function rellotge(c, x, y, s, t, ull = 0) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -170, -170, 340, 170, 34, "#2b2a45"); e.caja(c, -145, -145, 290, 120, 18, "#12112a"); }); texto(c, -20, -82, "9:41", 92, { color: "#ff5c5c" }); e.bola(c, 118, -84, 17, "#33324f", { grosor: 5 }); c.restore(); if (ull) lluor(c, x + 118 * s, y - 84 * s, 1.1 * s * ull + 0.2, t); }
export function lluor(c, x, y, s, t, col = "255,255,255") { if (s <= 0) return; const k = 1 + 0.18 * Math.sin(t * 9); for (const [R, a] of [[130, 0.18], [76, 0.35], [26, 1]]) { c.fillStyle = "rgba(" + col + "," + a + ")"; p.circulo(c, x, y, R * s * k); c.fill(); } c.strokeStyle = "rgba(" + col + ",0.95)"; c.lineWidth = 9 * s; c.lineCap = "round"; for (let i = 0; i < 4; i++) { const g = i * 1.571 + 0.785 + t * 0.5, a = 60 * s, b = 150 * s * k; c.beginPath(); c.moveTo(x + a * Math.cos(g), y + a * Math.sin(g)); c.lineTo(x + b * Math.cos(g), y + b * Math.sin(g)); c.stroke(); } }
// Oscuridad con un agujero de luz en (x, y).
export function fosc(c, x, y, R, a = 0.82) { c.save(); c.fillStyle = "rgba(20,18,58," + a + ")"; c.beginPath(); c.rect(-900, -900, 2900, 3800); if (R > 0) { c.moveTo(x + R, y); c.arc(x, y, R, 0, 6.283); } c.fill("evenodd"); if (R > 0) { c.fillStyle = "rgba(255,244,190,0.16)"; p.circulo(c, x, y, R); c.fill(); } c.restore(); }
export function maleta(c, x, y, s, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); tira(c, [-60, -400, -60, -300], 16, "#8d95b3"); tira(c, [60, -400, 60, -300], 16, "#8d95b3"); tira(c, [-60, -405, 60, -405], 20, "#33324f"); e.objeto(c, (c) => { e.caja(c, -150, -320, 300, 300, 40, "#ff5c8a"); for (const q of [-70, 0, 70]) e.caja(c, q - 9, -300, 18, 260, 8, "#d93c6c", { grosor: 4 }); e.bola(c, -100, -10, 24, "#33324f"); e.bola(c, 100, -10, 24, "#33324f"); }); c.restore(); }
export function detector(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, 0, 220, 80, 0, 0, 6.283); }, "#e8ecf5"); e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, 34, 160, 56, 0, 0, 6.283); }, "#fff"); }); c.fillStyle = "#c2c9dc"; for (let i = -3; i < 4; i++) c.fillRect(i * 34 - 7, 14, 14, 26); e.bola(c, 90, 56, 16, "#33324f", { grosor: 5 }); c.restore(); }
export function carregador(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -190, -230, 380, 460, 30, "#fff"); e.caja(c, -110, -140, 220, 260, 34, "#2b2a45"); e.caja(c, -50, 70, 100, 26, 8, "#8d95b3"); }); e.bola(c, 0, -60, 22, "#12112a", { grosor: 6 }); c.restore(); }
export function camara(c, x, y, s, viva = 1) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -60, 60, 120, 60, 14, "#565c86"); e.bola(c, 0, 0, 90, "#33324f"); e.bola(c, 0, 0, 56, "#12112a"); }); c.fillStyle = viva ? "#7fd8ff" : "#565c86"; p.circulo(c, 0, 0, 30); c.fill(); c.fillStyle = "#fff"; p.circulo(c, -16, -18, 12); c.fill(); c.restore(); }
