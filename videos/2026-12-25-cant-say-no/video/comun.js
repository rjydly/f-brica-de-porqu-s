// La sala, la invitación con gorro de fiesta, el pulgar, el NO, el miedo y las patatas.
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
export const PIJ = { ...NORA, ropa: "#8fd0ff", franja: "#fff", pantalon: "#8fd0ff" };
export const IRI = { ...IRIS, ropa: "#ff5c8a", franja: "#ffd23f" };
export function sala(c, t, { a = "#d8c8f8", b = "#cfbdf3", s = "#9a7fd0", y = 1880 } = {}) { fondo(c, a, b, y, s); e.objeto(c, (c) => { e.caja(c, 730, 1000, 240, 280, 16, "#fff"); e.caja(c, 750, 1020, 200, 240, 8, "#2b3170"); }); c.fillStyle = "#ffe27a"; p.circulo(c, 850 + 0 * t, 1100, 42); c.fill(); }
export function sofa(c, x, y, s, col = "#ff9a6a") { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -300, -420, 600, 320, 60, col); e.caja(c, -380, -290, 150, 290, 50, col); e.caja(c, 230, -290, 150, 290, 50, col); e.caja(c, -240, -190, 480, 180, 36, col); }); c.restore(); }
// La invitación: un sobre con cara, gorro de fiesta y matasuegras. (x,y): base.
export function sobre(c, x, y, s, t, { boca = "risa", cejas = 0, mira = 0, ang = 0, brazos = null, gorro = 1, maleta = 0 } = {}) { const w = Math.sin(t * 7); c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, [q * 70, -10, q * 74, 70 - Math.max(0, q * w) * 20], 24, "#ffd23f"); e.caja(c, q * 74 - 34 + q * 8, 56 - Math.max(0, q * w) * 20, 68, 32, 14, "#ff5c8a"); } if (brazos) for (const b of brazos) { tira(c, [Math.sign(b[0]) * 180, -130, b[0], b[1]], 28, "#ffd23f"); e.bola(c, b[0], b[1], 26, "#fff"); } if (maleta) { e.caja(c, 200, -40, 170, 130, 20, "#4cc3ff"); tira(c, [190, -110, 250, -60, 285, -44], 24, "#ffd23f"); } e.caja(c, -210, -270, 420, 270, 26, "#fff4d6"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-196, -262); g.lineTo(0, -130); g.lineTo(196, -262); g.closePath(); }, "#ffd98a"); if (gorro) { e.pieza(c, (g) => p.poligono(g, [[-80, -268], [70, -268], [-14, -440]]), "#ff5c8a"); e.bola(c, -14, -446, 28, "#ffd23f"); } }); ojos(c, 0, -110, 1.35, t, { boca, cejas, mira }); c.restore(); }
export function movil(c, x, y, s, t, { ang = 0, luz = "#eaf6ff", dentro = null } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -190, -340, 380, 680, 50, "#2b2a45"); e.caja(c, -166, -300, 332, 600, 26, luz); }); if (dentro) dentro(c); c.restore(); }
export function globo(c, x, y, w, h, s, tam, col, { mio = 0, color = "#1f1b3d" } = {}) { e.objeto(c, (c) => { e.caja(c, x, y, w, h, Math.min(36, h / 2), col); }); texto(c, x + w / 2, y + h / 2 + tam * 0.04, s, tam, { color }); void mio; }
export function pulgar(c, x, y, s, t, { nariz = 0, boca = "risa", cejas = 0, mira = 0, ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { tira(c, [0, 420, 0, 0], 210, "#ffd2b0"); e.caja(c, -58, -92, 116, 104, 44, "#ffe9dc"); if (nariz > 0.02) tira(c, [0, 138, 60 + 260 * nariz, 128 - 20 * nariz], 44, "#ffb98f"); }); ojos(c, 0, 90, 1.25, t, { boca, cejas, mira }); c.restore(); }
export function no(c, x, y, s, t, { boca = "feliz", cejas = 0, mira = 0, col = "#ff5c5c", ang = 0 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => e.caja(c, -170, -300, 340, 300, 60, col)); texto(c, 0, -218, "NO", 120, { color: "#fff" }); ojos(c, 0, -92, 1.2, t, { boca, cejas, mira }); c.restore(); }
export function miedo(c, x, y, s, t, { boca = "risa", cejas = 0.9, mira = 0 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => p.poligono(g, [[q * 70, -330], [q * 150, -300], [q * 170, -430]]), "#5a3aa0"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-220, 0); g.quadraticCurveTo(-260, -360, 0, -370); g.quadraticCurveTo(260, -360, 220, 0); for (let i = 1; i <= 5; i++) g.lineTo(220 - (i - 0.5) * 88 + 8 * Math.sin(t * 8 + i), i % 2 ? -44 : -44, 220 - i * 88), g.lineTo(220 - i * 88, 0); g.closePath(); }, "#7a52d0"); }); ojos(c, 0, -210, 1.8, t, { boca, cejas, mira }); c.restore(); }
export function patatas(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { for (const [a, b, q] of [[-60, -190, 0.4], [0, -215, -0.3], [58, -188, 0.2]]) e.pieza(c, (g) => p.ovalo(g, a, b, 46, 34, q), "#ffd98a"); e.pieza(c, (g) => p.poligono(g, [[-100, -190], [100, -190], [116, 0], [-116, 0]]), "#e8433c"); e.bola(c, 0, -90, 48, "#ffd23f"); }); c.restore(); }
