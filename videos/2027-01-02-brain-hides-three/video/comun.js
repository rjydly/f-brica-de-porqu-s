// El cerebro con brazos y cara de culpable, la nariz borrosa de lo que ves, los calcetines que hablan, el espejo, el móvil que llega tarde y el telón.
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
export const TEOV = { ...TEO, ropa: "#ffb03c", franja: "#fff6e4" };
const ROSA = "#ff9ec2", ROSAF = "#e0709c", PELL = "#b97a50";
// El cerebro, de pie. (x, y) es el suelo; mide unos 470. mI y mD: dónde van sus manos, en sus medidas.
export function cervell(c, x, y, s, t, { boca = "feliz", mira = 0, miraY = 0, cejas = 0, cierra = 0, mI = [-210, -130], mD = [210, -130], ang = 0, ulleres = 0, sua = 0 } = {}) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); const b = 5 * Math.sin(t * 3);
  e.objeto(c, (c) => {
    for (const q of [-1, 1]) { tira(c, [q * 54, -110, q * 56, -30], 34, ROSAF); e.pieza(c, (g) => p.ovalo(g, q * 66, -16, 48, 24), "#7a5cff"); }
    e.pieza(c, (g) => { g.beginPath(); for (const [a, d, R] of [[-120, -190, 84], [-150, -280, 88], [-84, -364, 88], [0, -390, 74], [84, -364, 88], [150, -280, 88], [120, -190, 84], [0, -180, 110], [0, -280, 150]]) { g.moveTo(a + R, d + b); g.arc(a, d + b, R, 0, 6.2832); } }, ROSA);
  });
  c.strokeStyle = ROSAF; c.lineWidth = 13; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -452 + b); c.quadraticCurveTo(14, -410 + b, 0, -374 + b); c.stroke();
  for (const q of [-1, 1]) { c.beginPath(); c.arc(q * 104, -372 + b, 40, q > 0 ? 3.4 : 4.4, q > 0 ? 5 : 6); c.stroke(); c.beginPath(); c.arc(q * 176, -262 + b, 38, q > 0 ? 2.2 : -0.6, q > 0 ? 3.8 : 1); c.stroke(); }
  ojos(c, 0, -270 + b, 1.35, t, { boca, mira, miraY, cejas, cierra });
  if (ulleres) { c.strokeStyle = TINTA; c.lineWidth = 12; for (const q of [-1, 1]) { p.circulo(c, q * 68, -270 + b, 62); c.stroke(); } }
  if (sua) for (const [a, f] of [[-190, 0], [196, 0.5]]) { const q = (t * 0.9 + f) % 1; c.save(); c.globalAlpha *= Math.sin(q * 3.14); e.pieza(c, (g) => p.gota(g, a, -380 + 120 * q, 20), "#8fdcff", { grosor: 6 }); c.restore(); }
  e.objeto(c, (c) => { for (const [q, m] of [[-1, mI], [1, mD]]) { const X = q * 168, Y = -205 + b, d = Math.hypot(m[0] - X, m[1] - Y), k = Math.max(0, 1 - d / 260) * 90; tira(c, [X, Y, (X + m[0]) / 2 + q * k * 0.7, (Y + m[1]) / 2 + k * 0.8, m[0], m[1]], 34, ROSA); e.bola(c, m[0], m[1], 32, ROSA); } });
  c.restore();
}
// La nariz, borrosa, tal como la ve el ojo derecho: entra por la izquierda, abajo. k 0..1: cuánto asoma; g: lo grande que es.
export function nasGran(C, t, { k = 1, g = 1, blur = 15 } = {}) {
  if (k <= 0) return; const H = p.hoja(320, 640), c = H.getContext("2d"); c.scale(0.25, 0.25); c.translate(200, 0); c.save(); c.translate(-40 - 620 * (1 - k), 2240 + 420 * (1 - k)); c.scale(g, g); c.rotate(0.012 * Math.sin(t * 3));
  const cam = (c) => { c.beginPath(); c.moveTo(-300, -1060); c.bezierCurveTo(-40, -1010, 90, -640, 250, -470); c.bezierCurveTo(420, -400, 520, -270, 470, -130); c.bezierCurveTo(430, -20, 300, -10, 230, -50); c.bezierCurveTo(190, 50, 30, 60, -60, 0); c.lineTo(-400, 200); c.closePath(); };
  c.filter = "blur(" + blur / 4 + "px)"; c.fillStyle = "#8a5230"; c.save(); c.translate(16, 8); cam(c); c.fill(); c.restore(); c.fillStyle = PELL; cam(c); c.fill();
  c.fillStyle = "#d79a6c"; p.ovalo(c, 300, -300, 120, 84, 0.5); c.fill(); c.fillStyle = "#e6b48c"; p.ovalo(c, 320, -322, 54, 34, 0.5); c.fill();
  c.strokeStyle = "#8a5230"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); c.moveTo(40, -210); c.bezierCurveTo(150, -230, 210, -130, 220, -60); c.stroke(); c.fillStyle = "#4a2a1a"; p.ovalo(c, 330, -66, 74, 26, -0.15); c.fill(); c.filter = "none"; c.restore(); C.drawImage(H, -200, 0, 1280, 2560);
}
// Una nariz pequeña y nítida, con cara o sin ella: la que se recorta.
export function nas(c, x, y, s, { ang = 0, col = PELL } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-24, -120); g.bezierCurveTo(-20, -60, -76, -30, -80, 10); g.bezierCurveTo(-84, 56, -36, 62, -22, 44); g.quadraticCurveTo(0, 66, 22, 44); g.bezierCurveTo(36, 62, 84, 56, 80, 10); g.bezierCurveTo(76, -30, 20, -60, 24, -120); g.quadraticCurveTo(0, -150, -24, -120); g.closePath(); }, col)); c.fillStyle = TINTA; for (const q of [-1, 1]) { p.ovalo(c, q * 36, 34, 13, 8); c.fill(); } c.restore(); }
// El parque, para mirar: cielo, árboles, un banco, y Nora que pasa. mira(c) dibuja más cosas.
export function parc(c, t, { x = 0, y = 1900 } = {}) {
  c.fillStyle = "#a9e2ff"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "#ffe27a"; p.circulo(c, 860 - x * 0.05, 1080, 80); c.fill(); c.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { const X = ((i * 520 + t * 22 - x * 0.15) % 2000 + 2000) % 2000 - 400; for (const [a, b, R] of [[-70, 10, 44], [0, -14, 62], [74, 12, 42]]) { p.circulo(c, X + a, 1120 + (i % 2) * 130 + b, R); c.fill(); } }
  c.fillStyle = "#8fd67a"; c.beginPath(); c.moveTo(-900, 3000); c.lineTo(-900, y - 60); for (let i = 0; i < 16; i++) c.lineTo(-700 + i * 170, y - 70 + 26 * Math.sin(i * 1.3 + x * 0.002)); c.lineTo(2000, 3000); c.closePath(); c.fill();
  for (let i = 0; i < 6; i++) { const X = ((i * 430 - x * 0.7) % 2580 + 2580) % 2580 - 560, o = 8 * Math.sin(t * 1.6 + i); e.objeto(c, (c) => { e.caja(c, X - 26, y - 300, 52, 290, 14, "#a8714a"); e.pieza(c, (g) => { g.beginPath(); for (const [a, b, R] of [[-96, -330, 92], [96, -330, 92], [0, -430, 118], [0, -320, 110]]) { g.moveTo(X + a + o + R, y + b); g.arc(X + a + o, y + b, R, 0, 6.2832); } }, i % 2 ? "#4fae5c" : "#63c16c"); }); }
  c.fillStyle = "#e9d2a0"; c.fillRect(-900, y + 40, 2900, 1200);
}
// Lo que ve un ojo: los bordes oscuros.
export function visio(c, t, k = 1) { c.save(); c.globalAlpha *= k; const G = c.createRadialGradient(540, 1250, 620, 540, 1250, 1060); G.addColorStop(0, "rgba(31,27,61,0)"); G.addColorStop(1, "rgba(31,27,61,0.85)"); c.fillStyle = G; c.fillRect(-300, -100, 1700, 2700); c.restore(); }
// El guiño: tapa un ojo de la cara (lado de la pantalla) con un párpado. h es lo que devuelve gente.
export function parpella(c, h, costat, k, { mira = 0, pell = PELL } = {}) {
  if (k <= 0) return; const s = h.radio / 190, x = h.cabeza[0] + (costat * 76 + 50 * mira) * s, y = h.cabeza[1] + 8 * s; c.save(); p.ovalo(c, x, y, 62 * s, 74 * s); c.clip(); c.fillStyle = pell; c.fillRect(x - 70 * s, y - 80 * s, 140 * s, 150 * s * k); c.restore();
  if (k > 0.9) { c.strokeStyle = TINTA; c.lineWidth = 15 * s; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 40 * s, y + 2 * s); c.quadraticCurveTo(x, y + 34 * s, x + 40 * s, y + 2 * s); c.stroke(); }
}
// Los ojos de una cara, con la mirada en m (-1 a 1), sin mover la cabeza.
export function ullsM(c, h, m, mira = 0) { const s = h.radio / 190; for (const q of [-1, 1]) { const x = h.cabeza[0] + (q * 76 + 50 * mira) * s, y = h.cabeza[1] + 8 * s; c.fillStyle = "#fff"; p.ovalo(c, x, y, 43 * s, 53 * s); c.fill(); c.fillStyle = "#2a1c2e"; p.circulo(c, x + 18 * s * m, y, 26 * s); c.fill(); c.fillStyle = "#fff"; p.circulo(c, x + 18 * s * m - 8 * s, y - 10 * s, 8 * s); c.fill(); } }
export function llum(c, x, y, t) { const a = 0.05 * Math.sin(t * 2 + x); c.save(); c.translate(x, 200); c.rotate(a); c.fillStyle = "rgba(255,226,122,0.2)"; p.circulo(c, 0, y - 200, 120); c.fill(); e.objeto(c, (c) => { e.caja(c, -5, 0, 10, y - 260, 3, "#1f1b3d"); e.bola(c, 0, y - 200, 56, "#ffe27a"); e.caja(c, -24, y - 276, 48, 34, 8, "#8a5a34"); }); c.restore(); }
// Una cosa escondida bajo una tela blanca.
export function tela(c, x, y, w, h, t, n, k) { const o = 7 * Math.sin(t * 4 + n * 2); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - w / 2, y); g.bezierCurveTo(x - w * 0.4, y - h * 0.5, x - w * 0.42 + o, y - h, x + o, y - h); g.bezierCurveTo(x + w * 0.42 + o, y - h, x + w * 0.4, y - h * 0.5, x + w / 2, y); for (let i = 0; i < 4; i++) { const X = x + w / 2 - (i + 1) * w / 4; g.quadraticCurveTo(X + w / 8, y + (i % 2 ? 34 : -26), X, y); } g.closePath(); }, "#eef1ff")); c.strokeStyle = "rgba(90,98,160,0.35)"; c.lineWidth = 10; c.lineCap = "round"; for (const q of [-0.2, 0.22]) { c.beginPath(); c.moveTo(x + q * w * 0.8 + o * 0.6, y - h * 0.5); c.quadraticCurveTo(x + q * w, y - h * 0.3, x + q * w * 1.2, y - 40); c.stroke(); } if (k > 0) texto(c, x + o, y - h * 0.7, String(n), 190, { color: "#ff3b4e", contorno: "#fff", k }); }
// Bizco: los dos ojos miran a la nariz.
export function bizco(c, h) { const s = h.radio / 190; for (const q of [-1, 1]) { const x = h.cabeza[0] + q * 76 * s, y = h.cabeza[1] + 8 * s; c.fillStyle = "#fff"; p.ovalo(c, x, y, 42 * s, 50 * s); c.fill(); c.fillStyle = "#2a1c2e"; p.circulo(c, x - q * 20 * s, y + 20 * s, 22 * s); c.fill(); c.fillStyle = "#fff"; p.circulo(c, x - q * 26 * s, y + 12 * s, 7 * s); c.fill(); } }
// Un calcetín con cara, de perfil: la punta hacia dir. (x, y) es el talón en el suelo.
export function mitjo(c, x, y, s, t, { dir = 1, col = "#ff5c8a", ratlla = "#ffd23f", cama = 0, boca = "feliz", mira = 0, miraY = 0, cierra = 0, cejas = 0, bra = null, pantalo = "#3b3f63" } = {}) {
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  if (cama) e.objeto(c, (c) => e.caja(c, -120, -2600, 250, 2110, 50, pantalo));
  const cam = (g) => { g.beginPath(); g.moveTo(-100, -520); g.lineTo(104, -520); g.lineTo(104, -250); g.bezierCurveTo(150, -200, 330, -190, 350, -90); g.bezierCurveTo(358, -20, 320, 0, 270, 0); g.lineTo(-50, 0); g.quadraticCurveTo(-112, -10, -110, -90); g.closePath(); };
  e.objeto(c, (c) => { e.pieza(c, cam, col); c.save(); cam(c); c.clip(); c.fillStyle = ratlla; for (const k of [-300, -200]) c.fillRect(-140, k, 250, 42); p.ovalo(c, 360, -40, 110, 130); c.fill(); p.ovalo(c, -120, -20, 84, 90); c.fill(); c.restore(); e.caja(c, -118, -556, 240, 86, 30, ratlla); });
  c.save(); c.translate(4, -400); c.scale(dir, 1); ojos(c, 0, 0, 1.1, t, { boca, mira, miraY, cierra, cejas }); c.restore();
  if (bra) e.objeto(c, (c) => { for (const q of [-1, 1]) { const m = [q * 190, -360 - 120 * bra - 16 * Math.sin(t * 11 + q)]; tira(c, [q * 92, -330, q * 170, -290, m[0], m[1]], 32, col); e.bola(c, m[0], m[1], 27, ratlla); } });
  c.restore();
}
export function sobre(c, x, y, s, { ang = 0, txt = "SOCK", col = "#ffffff" } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -130, -84, 260, 168, 18, col)); c.strokeStyle = TINTA; c.lineWidth = 8; c.lineJoin = "round"; c.beginPath(); c.moveTo(-122, -74); c.lineTo(0, 6); c.lineTo(122, -74); c.stroke(); texto(c, 0, 44, txt, 62, { color: "#ff3b4e" }); c.restore(); }
// El baño y el espejo. dins(c) se dibuja dentro del espejo.
export function bany(c, t) { c.fillStyle = "#bfe9e4"; c.fillRect(-900, -900, 2900, 3900); c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 8; for (let i = -4; i < 12; i++) { c.beginPath(); c.moveTo(i * 170, -900); c.lineTo(i * 170, 3000); c.stroke(); } for (let j = 0; j < 20; j++) { c.beginPath(); c.moveTo(-900, j * 170); c.lineTo(2000, j * 170); c.stroke(); } }
export function mirall(c, x, y, w, h, dins, { marc = "#ffd23f", vidre = "#dff3ff" } = {}) { e.objeto(c, (c) => e.caja(c, x - 34, y - 34, w + 68, h + 68, 70, marc)); c.save(); c.beginPath(); c.roundRect(x, y, w, h, 44); c.clip(); c.fillStyle = vidre; c.fillRect(x, y, w, h); dins?.(c); c.fillStyle = "rgba(255,255,255,0.3)"; p.poligono(c, [[x + w * 0.76, y], [x + w * 0.86, y], [x + w * 1.02, y + 130], [x + w * 1.02, y + 220]]); c.fill(); c.restore(); c.strokeStyle = TINTA; c.lineWidth = 9; c.beginPath(); c.roundRect(x, y, w, h, 44); c.stroke(); }
// Dos ojos grandes sueltos, con la mirada m de -1 a 1.
export function ullsG(c, x, y, s, m, { pell = "#7d4b32" } = {}) { c.save(); c.translate(x, y); c.scale(s, s); for (const q of [-1, 1]) { e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, q * 130, 0, 112, 128), "#ffffff")); c.fillStyle = "#7a4a2a"; p.circulo(c, q * 130 + 56 * m, 6, 58); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, q * 130 + 56 * m, 6, 34); c.fill(); c.fillStyle = "#fff"; p.circulo(c, q * 130 + 56 * m - 16, -12, 13); c.fill(); } c.restore(); }
export function mobil(c, x, y, s, t, dins, { ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -230, -430, 460, 860, 66, "#2b2a45")); c.save(); c.beginPath(); c.roundRect(-204, -402, 408, 804, 44); c.clip(); c.fillStyle = "#ffe2b0"; c.fillRect(-204, -402, 408, 804); dins?.(c); c.restore(); c.fillStyle = "#1f1b3d"; p.circulo(c, 0, -372, 15); c.fill(); c.fillStyle = "rgba(255,255,255,0.9)"; p.circulo(c, 0, 340, 40); c.fill(); c.strokeStyle = "#ff3b4e"; c.lineWidth = 9; p.circulo(c, 0, 340, 50); c.stroke(); c.restore(); }
// La mirada que salta de un lado al otro, rápida, cada T segundos.
export const salt = (t, T = 0.8) => { const k = Math.floor(t / T), u = p.suaviza(Math.min(1, (t / T - k) * T / 0.09)); return (k % 2 ? 1 : -1) * (2 * u - 1); };
export function telo(c, k, { col = "#c9252f", y0 = 200, y1 = 2240 } = {}) { if (k <= 0) return; const Y = p.mezcla(y0, y1, k); e.objeto(c, (c) => e.caja(c, -60, y0 - 300, 1200, Y - y0 + 300, 10, col)); c.fillStyle = "rgba(31,27,61,0.16)"; for (let i = 0; i < 9; i++) c.fillRect(-20 + i * 130, y0 - 300, 54, Y - y0 + 290); e.objeto(c, (c) => e.caja(c, -60, Y - 40, 1200, 56, 20, "#ffd23f")); }
