// La calle con el camión de la mudanza, la escalera, las cajas, la lámpara y el piano.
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
export const CAIXA = "#d9a066";
export function carrer(c, t) { c.fillStyle = "#a9dcff"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 3; i++) { const x = ((t * 24 + i * 470) % 1500) - 200; c.fillStyle = "#fff"; for (const [a, b, q] of [[-66, 10, 44], [0, -12, 60], [70, 12, 42]]) { p.circulo(c, x + a, 660 + i * 70 + b, q); c.fill(); } } e.objeto(c, (c) => { for (const [x, w2, y, col] of [[-60, 380, 1080, "#ffb38a"], [320, 330, 1180, "#ffe08a"], [650, 500, 1040, "#c9b6ff"]]) { e.caja(c, x, y, w2, 900, 10, col); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) e.caja(c, x + 60 + i * (w2 / 2 - 10), y + 70 + j * 190, 84, 110, 8, "#fff6dc"); } }); c.fillStyle = "#b9b3cf"; c.fillRect(-900, 1940, 2900, 1200); c.fillStyle = "#8c86a8"; c.fillRect(-900, 2090, 2900, 1200); c.fillStyle = "#cfcae0"; c.fillRect(-900, 1940, 2900, 16); }
// El camión, visto por detrás y abierto. dins(c): lo que lleva.
export function camio(c, x, y, s, d) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, q * 230 - 55, -90, 110, 110, 24, "#2b2a45"); e.caja(c, -350, -860, 700, 800, 24, "#ff8f3f"); e.caja(c, -300, -780, 600, 650, 10, "#4a3a52"); }); c.fillStyle = "#5e4a68"; p.poligono(c, [[-292, -138], [292, -138], [200, -230], [-200, -230]]); c.fill(); c.fillStyle = "#3a2d42"; c.fillRect(-200, -700, 400, 470); if (d) { c.save(); c.beginPath(); c.rect(-296, -776, 592, 642); c.clip(); d(c); c.restore(); } e.objeto(c, (c) => { e.caja(c, -370, -130, 740, 56, 16, "#c9cfe0"); for (const q of [-1, 1]) e.caja(c, q * 335 - 24, -60, 48, 40, 8, "#ff3b4e"); e.caja(c, -190, -850, 380, 62, 12, "#fff"); }); texto(c, 0, -816, "MOVING DAY", 50); c.restore(); }
export function caixa(c, x, y, s, { txt = "", ang = 0, col = CAIXA } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -110, -170, 220, 170, 10, col); e.caja(c, -22, -170, 44, 60, 4, "#f2dcae"); }); if (txt) texto(c, 0, -56, txt, 48); c.restore(); }
// La lámpara de pie: x, y es el centro del palo, por donde se coge.
export function lampada(c, x, y, s, t, { ang = 0, on = 1 } = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); if (on) { c.fillStyle = "rgba(255,226,120,0.3)"; p.circulo(c, 0, -270, 190 + 8 * Math.sin(t * 4)); c.fill(); } e.objeto(c, (c) => { e.caja(c, -12, -230, 24, 480, 8, "#8d6a4a"); e.pieza(c, (g) => p.ovalo(g, 0, 250, 96, 26), "#8d6a4a"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-70, -390], [70, -390], [130, -210], [-130, -210]], 16), "#ffd23f"); }); c.restore(); }
export function sofa(c, x, y, s, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -270, -230, 540, 190, 50, "#e2604a"); e.caja(c, -310, -150, 100, 170, 40, "#e2604a"); e.caja(c, 210, -150, 100, 170, 40, "#e2604a"); e.caja(c, -220, -100, 220, 90, 26, "#ff8a72"); e.caja(c, 0, -100, 220, 90, 26, "#ff8a72"); }); c.restore(); }
export function piano(c, x, y, s, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -290, -440, 580, 440, 20, "#3a2a55"); e.caja(c, -320, -210, 640, 70, 14, "#4d3a70"); e.caja(c, -300, -196, 600, 44, 6, "#fff"); }); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 17; i++) if (i % 7 !== 2 && i % 7 !== 6) c.fillRect(-276 + i * 34, -196, 18, 26); c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(-240, -400, 200, 140); c.restore(); }
export function cafe(c, x, y, s, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 2; i++) { const q = (t * 0.7 + i * 0.5) % 1; c.strokeStyle = "rgba(255,255,255," + 0.8 * Math.sin(q * 3.14) + ")"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(-14 + i * 28 + 8 * Math.sin(k + t * 4), -70 - q * 40 - k * 10); c.stroke(); } e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-44, -50], [44, -50], [32, 70], [-32, 70]], 10), "#fff"); e.caja(c, -50, -66, 100, 24, 8, "#5a3420"); e.caja(c, -42, -16, 84, 40, 6, "#c98a5a"); }); c.restore(); }
// La escalera del edificio, de izquierda (abajo) a derecha (arriba). peld(i): altura del peldaño.
export const PX = 150;
export const PY = 88;
export function escala(c, y0 = 2080) { c.fillStyle = "#ffe7c2"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#ffdfae"; for (let i = 0; i < 9; i++) c.fillRect(-60 + i * 150, -900, 75, 3800); c.fillStyle = "#b5784a"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.beginPath(); c.moveTo(-60, 2400); c.lineTo(-60, y0); for (let i = 0; i < 9; i++) { c.lineTo(-60 + i * PX, y0 - i * PY); c.lineTo(-60 + (i + 1) * PX, y0 - i * PY); } c.lineTo(1300, 2400); c.fill(); c.stroke(); }
export function rampa(x, y0 = 2080) { return y0 - Math.floor((x + 60) / PX) * PY; }
export function esquena(c, x, y, s, t, k = 1, col = "#ff3b4e") { if (k <= 0) return; for (let i = 0; i < 3; i++) { const q = (t * 1.4 + i / 3) % 1; c.strokeStyle = col; c.globalAlpha = 1 - q; c.lineWidth = 12 * s; p.circulo(c, x, y, (20 + 80 * q) * s * k); c.stroke(); } c.globalAlpha = 1; }
