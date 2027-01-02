// La noche nevada, el gatito naranja, la manta que se moja, la paja, la caja con su puerta, el coche con el motor caliente y el segundo gato.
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
export const NORAH = { ...NORA, gorro: "lana", colorGorro: "#2fae9a" };
export const GRIS = { pell: "#9aa3bd", ratlla: "#737c99", panxa: "#eef1fa", gordo: 1.35 };
export const NEGRE = { pell: "#4a4766", ratlla: "#353250", panxa: "#e9e6ff" };
const PELL = "#ff9d3c", RATLLA = "#e0761c", PANXA = "#fff3dc";
// La cabeza del gato, centrada en (x, y); de frente, 280 de ancha.
export function gatCap(c, x, y, s, t, { pell = PELL, ratlla = RATLLA, panxa = PANXA, mira = 0, miraY = 0, boca = "raya", cierra = 0, cejas = 0, ang = 0 } = {}) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  for (const q of [-1, 1]) {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[q * 36, -84], [q * 128, -24], [q * 122, -176]], 12), pell);
    c.fillStyle = "#ff9fb4"; p.poligonoRedondo(c, [[q * 66, -84], [q * 108, -56], [q * 106, -134]], 8); c.fill();
  }
  e.pieza(c, (g) => p.ovalo(g, 0, 0, 144, 112), pell);
  c.strokeStyle = ratlla; c.lineWidth = 15; c.lineCap = "round";
  for (const q of [-30, 0, 30]) { c.beginPath(); c.moveTo(q, -98 + Math.abs(q) * 0.2); c.lineTo(q * 0.8, -62); c.stroke(); }
  for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 130, 10); c.lineTo(q * 104, 8); c.stroke(); }
  c.fillStyle = panxa; p.ovalo(c, 0, 50, 60, 42); c.fill();
  ojos(c, 0, -12, 1.12, t, { mira, miraY, boca, cierra, cejas });
  c.fillStyle = "#ff5c8a"; p.ovalo(c, 0, 24, 15, 11); c.fill();
  c.strokeStyle = TINTA; c.lineWidth = 6;
  for (const q of [-1, 1]) for (const k of [-1, 1]) { c.beginPath(); c.moveTo(q * 76, 36 + k * 8); c.lineTo(q * 172, 34 + k * 24); c.stroke(); }
  c.restore();
}
// Sentado, de frente; (x, y) es donde apoya. Mide unos 470 de alto.
export function gatet(c, x, y, s, t, { pell = PELL, ratlla = RATLLA, panxa = PANXA, gordo = 1, tremola = 0, pota = 0, ...cap } = {}) {
  const d = tremola * 5 * Math.sin(t * 38), al = 3 * Math.sin(t * 3);
  c.save(); c.translate(x + d, y); c.scale(s, s);
  e.objeto(c, (c) => {
    tira(c, [80 * gordo, -34, 230 * gordo, -20, 196 * gordo + 16 * Math.sin(t * 3), -150], 42, pell);
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(-100 * gordo, 0); g.bezierCurveTo(-140 * gordo, -120, -84 * gordo, -250 - al, 0, -250 - al); g.bezierCurveTo(84 * gordo, -250 - al, 140 * gordo, -120, 100 * gordo, 0); g.closePath(); }, pell);
    c.fillStyle = panxa; p.ovalo(c, 0, -104, 56 * gordo, 84); c.fill();
    c.strokeStyle = ratlla; c.lineWidth = 15; c.lineCap = "round"; for (const q of [-1, 1]) for (const k of [0, 1]) { c.beginPath(); c.moveTo(q * (104 - 6 * k) * gordo, -96 - 44 * k); c.lineTo(q * (74 - 4 * k) * gordo, -92 - 44 * k); c.stroke(); }
    for (const q of [-1, 1]) if (!(pota && q === 1)) e.pieza(c, (g) => p.ovalo(g, q * 44, -12, 42, 25), pell);
    if (pota) tira(c, [56, -120, 120, -120 - 40 * pota, 130, -130 - 110 * pota], 46, pell);
    gatCap(c, 0, -320 - al, 1 + 0.08 * (gordo - 1), t, { pell, ratlla, panxa, ...cap });
  });
  c.restore();
}
// Enroscado, dormido o con un ojo abierto.
export function gatJau(c, x, y, s, t, { pell = PELL, ratlla = RATLLA, panxa = PANXA, cierra = 1, boca = "feliz", tremola = 0, mira = 0, miraY = 0, cejas = 0 } = {}) {
  const al = 5 * Math.sin(t * 2.4); c.save(); c.translate(x + tremola * 5 * Math.sin(t * 38), y); c.scale(s, s);
  e.objeto(c, (c) => {
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, 0); g.bezierCurveTo(-230, -150, -90, -226 - al, 40, -220 - al); g.bezierCurveTo(210, -214 - al, 250, -60, 200, 0); g.closePath(); }, pell);
    c.strokeStyle = ratlla; c.lineWidth = 16; c.lineCap = "round"; for (const q of [20, 76, 132]) { c.beginPath(); c.moveTo(q, -206 - al + (q - 20) * 0.28); c.lineTo(q + 12, -160 - al + (q - 20) * 0.28); c.stroke(); }
    tira(c, [196, -44, 120, 16, -20, -14], 44, pell);
    gatCap(c, -130, -116 - al * 0.4, 0.86, t, { pell, ratlla, panxa, cierra, boca, mira, miraY, cejas, ang: -0.08 });
  });
  c.restore();
}
// Andando de lado. dir 1 va a la derecha. El paso va con lo que avanza: pon x y el paso sale solo.
export function gatVa(c, x, y, s, t, { dir = 1, pell = PELL, ratlla = RATLLA, panxa = PANXA, gordo = 1, quiet = 0, ...cap } = {}) {
  const w = x * 0.021 / s * dir, K = 1 - quiet; c.save(); c.translate(x, y); c.scale(s * dir, s);
  e.objeto(c, (c) => {
    const pata = (X, f, col) => { const a = Math.sin(w + f) * 48 * K, up = Math.max(0, Math.cos(w + f)) * 24 * K; tira(c, [X, -120, X + a * 0.35 + 8, -60, X + a, -20 - up], 42, col); };
    const fosc = p.oscurece(pell, 0.16);
    tira(c, [-130, -160, -230, -190, -214 + 14 * Math.sin(t * 5), -320], 40, pell);
    pata(-84, 3.1, fosc); pata(104, 0, fosc);
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, -150); g.bezierCurveTo(-160, -240 - 14 * gordo, 130, -236, 150, -160); g.bezierCurveTo(150, -80 + 30 * (gordo - 1), -140, -70 + 90 * (gordo - 1), -150, -150); g.closePath(); }, pell);
    c.strokeStyle = ratlla; c.lineWidth = 15; c.lineCap = "round"; for (const q of [-70, -20, 30]) { c.beginPath(); c.moveTo(q, -208); c.lineTo(q - 8, -166); c.stroke(); }
    pata(-112, 0, pell); pata(76, 3.1, pell);
    gatCap(c, 158, -262 + 5 * Math.sin(w * 2), 0.86, t, { pell, ratlla, panxa, mira: 0.6, ...cap });
  });
  c.restore();
}
export function neu(c, t, { n = 60, v = 190, vent = 30, tam = 1, y0 = 220, y1 = 2200, semilla = "neu", a = 0.95 } = {}) {
  const q = p.azar(semilla); c.fillStyle = "rgba(255,255,255," + a + ")";
  for (let i = 0; i < n; i++) { const X = q.entre(0, 1300), h = y1 - y0, k = q.entre(0.6, 1.4), y = (q() * h + t * v * k) % h, R = q.entre(5, 15) * tam; p.circulo(c, ((X + t * vent * k + 26 * Math.sin(t * 1.3 + i)) % 1300 + 1300) % 1300 - 110, y0 + y, R); c.fill(); }
}
export function floc(c, x, y, R, ang) { c.save(); c.translate(x, y); c.rotate(ang); for (const [col, w] of [[TINTA, 0.26], ["#ffffff", 0.14]]) { c.strokeStyle = col; c.lineWidth = R * w; c.lineCap = "round"; for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * 1.0472); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -R); c.moveTo(0, -R * 0.6); c.lineTo(R * 0.28, -R * 0.84); c.moveTo(0, -R * 0.6); c.lineTo(-R * 0.28, -R * 0.84); c.stroke(); c.restore(); } } c.restore(); }
// El cielo de noche (dia 0) o de mañana (dia 1), con casas nevadas al fondo y el suelo de nieve en y.
export function pati(c, t, { dia = 0, y = 1880, x = 0, cases = 1, sol = null } = {}) {
  const m = (a, b) => p.mezclaColor(a, b, dia); c.fillStyle = m("#262b66", "#a9dcff"); c.fillRect(-900, -900, 2900, 3900);
  const q = p.azar("est"); if (dia < 0.6) { for (let i = 0; i < 30; i++) { c.fillStyle = "rgba(255,255,255," + (1 - dia) * (0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))) + ")"; p.circulo(c, q.entre(0, 1080), q.entre(240, 1300), q.entre(2, 6)); c.fill(); } c.fillStyle = "rgba(255,243,196," + (1 - dia) + ")"; p.circulo(c, 900, 1080, 62); c.fill(); }
  if (sol) { c.fillStyle = "#ffd23f"; p.circulo(c, sol[0], sol[1], 110); c.fill(); }
  if (cases) for (let i = -1; i < 7; i++) { const X = ((i * 300 - x * 0.4) % 2100 + 2100) % 2100 - 400, h = 330 + (i * 97 + 300) % 150; c.fillStyle = m(["#3c4288", "#454b94", "#383d80"][(i + 3) % 3], ["#ffb9a0", "#ffe2a8", "#c9d8ff"][(i + 3) % 3]); c.fillRect(X, y - h, 230, h + 60); c.fillStyle = m("#dfe6ff", "#ffffff"); p.poligonoRedondo(c, [[X - 34, y - h + 10], [X + 115, y - h - 130], [X + 264, y - h + 10]], 18); c.fill(); c.fillStyle = m("#ffd978", "#8fc4e8"); c.fillRect(X + 40, y - h + 70, 56, 70); c.fillRect(X + 134, y - h + 70, 56, 70); }
  c.fillStyle = m("#cdd8fb", "#f4f8ff"); c.beginPath(); c.moveTo(-900, 3000); c.lineTo(-900, y); for (let i = 0; i <= 14; i++) c.lineTo(-500 + i * 170, y + 16 * Math.sin(i * 1.7 + x * 0.004)); c.lineTo(2000, 3000); c.closePath(); c.fill();
}
// La entrada de casa: pared, puerta con luz, escalón.
export function entrada(c, t, { porta = 780, y = 1880 } = {}) {
  c.fillStyle = "#4a4388"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "#544c96"; for (let j = 0; j < 24; j++) for (let i = -3; i < 9; i++) c.fillRect(i * 210 + (j % 2) * 105, 240 + j * 72, 190, 56);
  c.fillStyle = "rgba(255,214,120,0.28)"; p.poligono(c, [[porta - 190, y], [porta + 190, y], [porta + 330, y + 420], [porta - 560, y + 420]]);
  e.objeto(c, (c) => { e.caja(c, porta - 200, y - 800, 400, 810, 24, "#fff6e4"); e.caja(c, porta - 166, y - 766, 332, 770, 14, "#e8503a"); e.caja(c, porta - 110, y - 700, 220, 250, 14, "#ffe08a"); e.bola(c, porta - 124, y - 350, 20, "#ffd23f"); });
  c.fillStyle = "#cdd8fb"; c.fillRect(-900, y, 2900, 1500); c.fillStyle = "rgba(255,214,120,0.35)"; p.poligono(c, [[porta - 190, y], [porta + 190, y], [porta + 260, y + 420], [porta - 480, y + 420]]); c.fill();
}
const quadres = (c, x, y, w, h, n = 90) => { c.fillStyle = "rgba(255,255,255,0.34)"; for (let i = 0; i * n * 2 < w; i++) c.fillRect(x + i * n * 2 + n * 0.5, y, n * 0.8, h); for (let j = 0; j * n * 2 < h; j++) c.fillRect(x, y + j * n * 2 + n * 0.5, w, n * 0.8); };
// La manta doblada que cuelga de las dos manos (para delante: (c, r) => mantaMans(c, r)).
export function mantaMans(c, h, t, { col = "#ff5c8a", llarg = 330 } = {}) { const [a, b] = h.manoI, [d, f] = h.manoD, x0 = a - 70, x1 = d + 70, o = 14 * Math.sin(t * 5), cam = (g) => { g.beginPath(); g.moveTo(x0, b - 20); g.quadraticCurveTo((x0 + x1) / 2, (b + f) / 2 + 36, x1, f - 20); g.lineTo(x1 + o, f + llarg); g.quadraticCurveTo((x0 + x1) / 2 + o, f + llarg + 40, x0 + o, b + llarg); g.closePath(); }; e.objeto(c, (c) => { e.pieza(c, cam, col); c.save(); cam(c); c.clip(); quadres(c, x0 - 40, b - 60, x1 - x0 + 120, llarg + 160, 46); c.restore(); }); }
// La manta en el suelo. mulla 0..1: se hincha, se oscurece y chorrea.
export function manta(c, x, y, s, t, { mulla = 0 } = {}) {
  const col = p.mezclaColor("#ff5c8a", "#8a4f9e", mulla), W = 350 + 40 * mulla, H = 86 + 46 * mulla; c.save(); c.translate(x, y); c.scale(s, s);
  if (mulla > 0) { c.fillStyle = "rgba(90,130,220," + 0.55 * mulla + ")"; p.ovalo(c, 0, 14, W * (1 + 0.24 * mulla), 56); c.fill(); }
  const cam = (g) => { g.beginPath(); g.moveTo(-W, 0); g.bezierCurveTo(-W - 50, -H, -W * 0.6, -H * 1.2, -W * 0.3, -H); g.bezierCurveTo(0, -H * 0.7, W * 0.3, -H * 1.3, W * 0.6, -H); g.bezierCurveTo(W + 40, -H * 0.9, W + 40, -20, W, 0); g.quadraticCurveTo(0, 30, -W, 0); g.closePath(); };
  e.objeto(c, (c) => { e.pieza(c, cam, col); c.save(); cam(c); c.clip(); quadres(c, -W - 60, -H - 60, 2 * W + 140, H + 120, 52); c.restore(); });
  if (mulla > 0.3) for (let i = 0; i < 7; i++) { const q = (t * 0.9 + i * 0.37) % 1; c.save(); c.globalAlpha *= (1 - q) * mulla; e.pieza(c, (g) => p.gota(g, -W * 0.9 + i * W * 0.3, -40 + 110 * q, 17), "#5fb4ff", { grosor: 5 }); c.restore(); }
  c.restore();
}
// Un montón de paja (o de heno: col verde). alt: lo alto que es. cau 0..1: el heno mojado se aplasta.
export function palla(c, x, y, w, alt, t, { col = "#ffd25a", fosc = "#d99a1e", semilla = "palla" } = {}) {
  e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - w / 2, y); g.bezierCurveTo(x - w * 0.5, y - alt * 0.9, x - w * 0.2, y - alt, x, y - alt); g.bezierCurveTo(x + w * 0.2, y - alt, x + w * 0.5, y - alt * 0.9, x + w / 2, y); g.closePath(); }, col));
  const q = p.azar(semilla); c.lineCap = "round"; for (let i = 0; i < 46; i++) { const u = q.entre(-0.46, 0.46), h = alt * Math.sqrt(1 - 4 * u * u * 0.9) * q(), a = q.entre(-0.9, 0.9) + 0.03 * Math.sin(t * 2 + i), L = q.entre(40, 90), X = x + u * w, Y = y - h; for (const [k, W] of [[fosc, 13], [i % 3 ? "#ffe28a" : "#fff0b8", 6]]) { c.strokeStyle = col === "#ffd25a" || W === 13 ? k : p.aclara(col, 0.25); c.lineWidth = W; c.beginPath(); c.moveTo(X - Math.cos(a) * L / 2, Y - Math.sin(a) * L / 2); c.lineTo(X + Math.cos(a) * L / 2, Y + Math.sin(a) * L / 2); c.stroke(); } }
}
export function bala(c, x, y, w, h, t) { e.objeto(c, (c) => e.caja(c, x - w / 2, y - h / 2, w, h, 26, "#ffd25a")); const q = p.azar("bala"); c.lineCap = "round"; for (let i = 0; i < 34; i++) { const X = x + q.entre(-0.42, 0.42) * w, Y = y + q.entre(-0.38, 0.38) * h, L = q.entre(30, 70), a = q.entre(-0.35, 0.35); c.strokeStyle = i % 2 ? "#d99a1e" : "#fff0b8"; c.lineWidth = 8; c.beginPath(); c.moveTo(X - L / 2 * Math.cos(a), Y - L / 2 * Math.sin(a)); c.lineTo(X + L / 2 * Math.cos(a), Y + L / 2 * Math.sin(a)); c.stroke(); } for (const k of [-0.24, 0.24]) { c.fillStyle = "#b8503a"; c.fillRect(x + k * w - 9, y - h / 2 + 5, 18, h - 10); } }
// La caja: (x, y) es el centro de la base. gira 1 a -1 le da la vuelta. dins(c) se ve por la puerta (centro 0, -150).
export function caixa(c, x, y, s, t, { w = 560, h = 380, porta = 1, px = 0, tapa = 1, tapaY = 0, palla: pa = 0, col = "#4fb3c8", neuT = 0, gira = 1, dins } = {}) {
  c.save(); c.translate(x, y); c.scale(s * (Math.abs(gira) < 0.06 ? 0.06 : Math.abs(gira)), s);
  e.objeto(c, (c) => {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-w / 2, -h], [w / 2, -h], [w / 2 - 28, 0], [-w / 2 + 28, 0]], 26), col);
    c.fillStyle = "rgba(255,255,255,0.22)"; for (const q of [-1, 1]) c.fillRect(q * (w / 2 - 66) - 10, -h + 40, 20, h - 80);
    if (porta > 0) { const R = 118 * porta, X = px * Math.sign(gira || 1); e.bola(c, X, -165, R, "#2b2450"); c.save(); p.circulo(c, X, -165, R - 5); c.clip(); c.translate(X, 0); if (pa) { c.fillStyle = "#e8ae34"; c.fillRect(-140, -118, 280, 130); } dins?.(c); if (pa) { c.lineCap = "round"; for (let i = 0; i < 12; i++) { c.strokeStyle = i % 2 ? "#ffd25a" : "#fff0b8"; c.lineWidth = 11; c.beginPath(); c.moveTo(-120 + i * 22, -50); c.lineTo(-132 + i * 24, -96 - (i * 37) % 26); c.stroke(); } } c.restore(); }
  });
  if (tapa) e.objeto(c, (c) => { e.caja(c, -w / 2 - 26, -h - 42 - tapaY, w + 52, 66, 24, p.oscurece(col, 0.2)); if (neuT) e.pieza(c, (g) => { g.beginPath(); g.moveTo(-w / 2 - 10, -h - 38 - tapaY); g.bezierCurveTo(-w / 2, -h - 130 * neuT - tapaY, w / 2, -h - 130 * neuT - tapaY, w / 2 + 10, -h - 38 - tapaY); g.closePath(); }, "#ffffff"); });
  c.restore();
}
// El coche, de lado, con el capó a la derecha. (x, y) es el suelo bajo el centro. obert 0..1 enseña el motor.
export function cotxe(c, x, y, s, t, { bota = 0, neuS = 1, obert = 0, dins } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "rgba(31,27,61,0.22)"; p.ovalo(c, 0, 4, 470, 34); c.fill(); c.translate(0, -bota);
  e.objeto(c, (c) => {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-330, -250], [-240, -470], [60, -470], [180, -250]], 46), "#3f8cff");
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-280, -262], [-214, -432], [-100, -432], [-100, -262]], 18), "#cdeeff"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-72, -262], [-72, -432], [40, -432], [130, -262]], 18), "#cdeeff");
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(-440, -90); g.lineTo(-440, -210); g.quadraticCurveTo(-436, -262, -380, -262); g.lineTo(170, -262); g.quadraticCurveTo(400, -262, 440, -190); g.lineTo(450, -90); g.closePath(); }, "#3f8cff");
    e.caja(c, -470, -116, 940, 50, 22, "#c9cfe6"); e.bola(c, 420, -176, 28, "#fff3b0"); e.caja(c, -60, -222, 76, 18, 8, "#c9cfe6");
    if (neuS) e.pieza(c, (g) => { g.beginPath(); g.moveTo(-250, -462); g.bezierCurveTo(-230, -540, 50, -540, 72, -462); g.quadraticCurveTo(30, -440, -10, -462); g.quadraticCurveTo(-90, -436, -160, -462); g.quadraticCurveTo(-210, -444, -250, -462); g.closePath(); }, "#ffffff");
  });
  if (obert > 0) { c.save(); c.globalAlpha *= obert; e.objeto(c, (c) => e.caja(c, 150, -244, 262, 158, 30, "#2b2450")); c.save(); c.beginPath(); c.roundRect(156, -238, 250, 146, 26); c.clip(); dins?.(c); c.restore(); c.restore(); }
  c.translate(0, bota); e.objeto(c, (c) => { for (const X of [-270, 280]) { e.bola(c, X, -74, 78, "#2b2a45"); e.bola(c, X, -74, 38, "#c9cfe6"); } }); c.restore();
}
export function motor(c, t) { c.fillStyle = "#4a3b6e"; c.fillRect(140, -260, 300, 200); c.fillStyle = "rgba(255,140,60," + (0.34 + 0.1 * Math.sin(t * 4)) + ")"; p.circulo(c, 280, -120, 130); c.fill(); e.caja(c, 176, -128, 210, 60, 12, "#8d95b3"); for (let i = 0; i < 4; i++) e.caja(c, 192 + i * 48, -146, 30, 30, 6, "#c9cfe6"); }
export const calor = (c, x, y, t, { n = 3, alto = 200, col = "255,138,60", w = 90 } = {}) => { c.lineCap = "round"; for (let i = 0; i < n; i++) { const q = (t * 0.6 + i / n) % 1, X = x + (i - (n - 1) / 2) * w; c.strokeStyle = "rgba(" + col + "," + 0.9 * Math.sin(q * 3.14) + ")"; c.lineWidth = 18; c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(X + 18 * Math.sin(k * 1.2 + t * 4), y - alto * q - k * 16); c.stroke(); } };
// La sala de casa de noche: la ventana da al patio. fora(c) se dibuja al otro lado del cristal.
export function sala(c, t, { x = 620, y = 1010, w = 380, h = 560, a = "#ffcf9a", b = "#ffc68a", fora } = {}) {
  fondo(c, a, b, 1900, "#b8704a"); e.objeto(c, (c) => e.caja(c, x - 26, y - 26, w + 52, h + 52, 22, "#fff6e4"));
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = "#262b66"; c.fillRect(x, y, w, h); c.fillStyle = "#cdd8fb"; c.fillRect(x, y + h * 0.72, w, h); fora?.(c); neu(c, t, { n: 90, tam: 0.8 }); c.restore();
  c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.strokeRect(x, y, w, h); e.objeto(c, (c) => e.caja(c, x - 50, y + h + 18, w + 100, 42, 16, "#fff6e4"));
}
export function rellotge(c, x, y, R, h) { e.objeto(c, (c) => { e.bola(c, x, y, R, "#ffffff"); }); c.strokeStyle = TINTA; c.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = i * 0.5236; c.lineWidth = i % 3 ? R * 0.05 : R * 0.09; c.beginPath(); c.moveTo(x + Math.cos(a) * R * 0.78, y + Math.sin(a) * R * 0.78); c.lineTo(x + Math.cos(a) * R * 0.88, y + Math.sin(a) * R * 0.88); c.stroke(); } for (const [v, L, W, col] of [[h / 12, 0.5, 0.11, TINTA], [h, 0.72, 0.08, "#ff3b4e"]]) { const a = v * 6.2832 - 1.5708; c.strokeStyle = col; c.lineWidth = R * W; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * R * L, y + Math.sin(a) * R * L); c.stroke(); } c.fillStyle = TINTA; p.circulo(c, x, y, R * 0.08); c.fill(); }
// El perrazo, sentado, de frente.
export function gos(c, x, y, s, t, { mira = 0, miraY = 0, boca = "mal", cejas = 0 } = {}) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => {
  e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, 0); g.bezierCurveTo(-230, -260, -130, -380, 0, -380); g.bezierCurveTo(130, -380, 230, -260, 190, 0); g.closePath(); }, "#a8714a"); c.fillStyle = "#f2dcc0"; p.ovalo(c, 0, -150, 96, 130); c.fill(); for (const q of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, q * 84, -18, 72, 36), "#a8714a");
  e.caja(c, -120, -392, 240, 44, 20, "#e8303e"); e.bola(c, 0, -346, 26, "#ffd23f");
  e.pieza(c, (g) => p.ovalo(g, 0, -520, 196, 168), "#a8714a"); for (const q of [-1, 1]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(q * 120, -660); g.bezierCurveTo(q * 260, -690, q * 290, -480, q * 220, -400); g.bezierCurveTo(q * 170, -420, q * 170, -560, q * 120, -660); g.closePath(); }, "#7d4f30");
  e.pieza(c, (g) => p.ovalo(g, 0, -452, 124, 88), "#f2dcc0"); ojos(c, 0, -566, 1.3, t, { mira, miraY, boca: null, cejas }); e.pieza(c, (g) => p.ovalo(g, 0, -500, 44, 30), "#2b2450"); c.strokeStyle = TINTA; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -470); c.lineTo(0, -440); c.stroke(); c.beginPath(); if (boca === "mal") c.arc(0, -396, 42, Math.PI + 0.4, -0.4); else c.arc(0, -452, 44, 0.3, 2.84); c.stroke(); }); c.restore(); }
export function claus(c, x, y, s, t) { c.save(); c.translate(x, y); c.rotate(0.35 * Math.sin(t * 9)); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-14, 60], [14, 60], [14, 230], [52, 230], [52, 204], [34, 204], [34, 176], [52, 176], [52, 150], [-14, 150]], 5), "#c9cfe6"); e.bola(c, 0, 46, 52, "#ffd23f"); e.bola(c, 0, 46, 18, "#ff9a3c"); }); c.restore(); }
export const alenada = (c, x, y, t, k = 1) => { for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; c.fillStyle = "rgba(235,242,255," + 0.6 * (1 - q) + ")"; p.circulo(c, x + 110 * q * k, y - 40 * q, 16 + 34 * q); c.fill(); } };
export function sofa(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -430, -560, 860, 420, 70, "#6a5ac0"); }); c.restore(); }
export function sofaD(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -350, -250, 700, 190, 50, "#7c6cd4"); e.caja(c, -350, -130, 700, 130, 30, "#6a5ac0"); for (const q of [-1, 1]) e.caja(c, q * 420 - 75, -360, 150, 360, 60, "#7c6cd4"); }); c.restore(); }
