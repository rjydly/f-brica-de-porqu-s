// La calle nevada, la farola con cara, la lengua, el calor y el hielo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
export * from "./accion.js";
import { texto } from "./accion.js";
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
export const TEU = { ...TEO, ropa: "#e8433c", franja: "#fff", pantalon: "#2b3a70" };
export const BRU = { ...BRUNO, ropa: "#5cc0a8", franja: "#ffe27a", pantalon: "#4c5a8c" };
export const LOL = { ...LOLA, ropa: "#ffb52e", franja: "#fff", pantalon: "#5a3a8a" };
export const az = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
export function calle(c, t, { a = "#8fb8f0", b = "#a4c8f6", y = 1900 } = {}) { c.fillStyle = a; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = b; p.ovalo(c, 540, 1500, 1100, 560); c.fill(); e.objeto(c, (c) => { for (const [x, h, col] of [[-120, 620, "#c98aa8"], [170, 520, "#8f9ce0"], [640, 580, "#e0a88a"], [930, 500, "#8fc0b0"]]) { e.caja(c, x, y - h, 260, h + 40, 8, col); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 24, y - h + 20); g.lineTo(x + 130, y - h - 110); g.lineTo(x + 284, y - h + 20); g.closePath(); }, "#fff"); for (const q of [46, 156]) e.caja(c, x + q, y - h + 90, 62, 80, 8, "#ffe9a0"); } }); c.fillStyle = "#f4f8ff"; c.fillRect(-900, y, 2900, 1200); c.fillStyle = "#dfe9fb"; for (let i = 0; i < 6; i++) { p.ovalo(c, i * 230 - 60, y + 70 + (i % 2) * 90, 130, 22); c.fill(); } nieva(c, t); }
export function nieva(c, t, n = 34) { c.fillStyle = "#fff"; c.beginPath(); for (let i = 0; i < n; i++) { const q = (t * (0.13 + 0.1 * az(i)) + az(i + 50)) % 1, x = az(i + 90) * 1160 - 40 + 26 * Math.sin(t * 1.4 + i), y = 700 + 1450 * q; c.moveTo(x + 9, y); c.arc(x, y, 6 + 4 * az(i + 7), 0, 6.283); } c.fill(); }
// La farola, con cara. (x,y): suelo.
export function farola(c, x, y, s, t, { boca = "raya", cejas = 0, mira = 0, miraY = 0, cierra = 0, roja = 0, antifaz = 0, ang = 0, col = "#7a88b0" } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -110, -50, 220, 50, 14, "#5a668c"); e.caja(c, -72, -820, 144, 790, 30, col); e.caja(c, -100, -850, 200, 46, 14, "#5a668c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-70, -850); g.lineTo(-110, -1010); g.lineTo(110, -1010); g.lineTo(70, -850); g.closePath(); }, "#ffe9a0"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-140, -1000); g.quadraticCurveTo(0, -1110, 140, -1000); g.closePath(); }, "#5a668c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-120, -1026); g.quadraticCurveTo(0, -1140, 120, -1026); g.quadraticCurveTo(60, -1050, 0, -1036); g.quadraticCurveTo(-60, -1050, -120, -1026); g.closePath(); }, "#fff"); }); if (roja) { c.fillStyle = `rgba(255,90,90,${0.55 * roja})`; c.beginPath(); c.roundRect(-66, -690, 132, 300, 30); c.fill(); } if (antifaz) { c.fillStyle = TINTA; c.beginPath(); c.roundRect(-84, -690, 168, 86, 36); c.fill(); } ojos(c, 0, -640, 0.95, t, { boca, cejas, mira, miraY, cierra }); c.restore(); }
// La lengua: de la boca al metal.
export function lengua(c, x1, y1, x2, y2, { w = 46, cae = 0 } = {}) { c.lineCap = "round"; const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + cae; for (const [col, W] of [[TINTA, w + 16], ["#ff7a92", w], ["#e85a78", 6]]) { c.strokeStyle = col; c.lineWidth = W; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke(); } }
// La lengua suelta, personaje. (x,y): base.
export function lenguaP(c, x, y, s, t, { boca = "o", cejas = -0.8, mira = 0, miraY = 0, cierra = 0, brazos = null, ang = 0, venda = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { if (brazos) for (const b of brazos) { tira(c, [Math.sign(b[0]) * 120, -150, b[0], b[1]], 34, "#ff9ab0"); e.bola(c, b[0], b[1], 26, "#fff"); } e.pieza(c, (g) => { g.beginPath(); g.moveTo(-140, 0); g.lineTo(-150, -220); g.quadraticCurveTo(-150, -400, 0, -400); g.quadraticCurveTo(150, -400, 150, -220); g.lineTo(140, 0); g.closePath(); }, "#ff8aa2"); if (venda) { e.caja(c, -60, -384, 130, 50, 16, "#ffe0c2"); } }); c.strokeStyle = "#e85a78"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -330); c.lineTo(0, -290); c.moveTo(0, -80); c.lineTo(0, -20); c.stroke(); ojos(c, 0, -190, 1.45, t, { boca, cejas, mira, miraY, cierra }); c.restore(); }
export function calor(c, x, y, s, t, { boca = "feliz", cejas = 0, mira = 0 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-62, 0); g.quadraticCurveTo(-96, -80, -40, -120); g.quadraticCurveTo(-34, -80, -14, -90); g.quadraticCurveTo(-20, -160, 24 + 8 * Math.sin(t * 9 + x), -196); g.quadraticCurveTo(26, -130, 56, -100); g.quadraticCurveTo(96, -50, 60, 0); g.quadraticCurveTo(0, 30, -62, 0); g.closePath(); }, "#ff8a3c"); }); ojos(c, 0, -52, 0.7, t, { boca, cejas, mira }); c.restore(); }
export function hielo(c, x, y, s, t, { boca = "risa", cejas = 0.8, mira = 0, ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -100, -200, 200, 200, 36, "#c4ecff")); c.fillStyle = "rgba(255,255,255,0.8)"; c.beginPath(); c.roundRect(-82, -182, 50, 26, 12); c.fill(); ojos(c, 0, -104, 1.05, t, { boca, cejas, mira }); c.restore(); }
// Una persona pegada a la farola. Devuelve lo de persona.
export function pegado(c, q, op, px, { estira = 0, w = 44 } = {}) { const r = gente(c, q, op), [x, y] = r.boca; lengua(c, x + 4, y + 6, px, y + 4, { w: w * (1 - 0.35 * estira), cae: (1 - estira) * 26 }); return r; }
