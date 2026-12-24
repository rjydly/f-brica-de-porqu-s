// Los sitios de este vídeo: la ducha de Teo, el comedor de Lola, el pasillo, la puerta, el chat y el rótulo de cada mensaje.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { sombra, texto } from "./accion.js";
export * from "./accion.js";
export const TEO = { ...p.GENTE.teo }, LOLA = { ...p.GENTE.lola };
export const TEO_BATA = { ...TEO, ropa: "#ffffff", franja: "#cfe6ff", pantalon: "#b97a50" };
export const TEO_DUCHA = { ...TEO, ropa: "#b97a50", franja: null };
export const TEO_TRAJE = { ...TEO, ropa: "#23233f", franja: null, pantalon: "#23233f", zapatos: "#8a5a44" };
export const LOLA_BATA = { ...LOLA, ropa: "#ffffff", franja: "#ff9ec4", pantalon: "#7d4b32", zapatos: "#ff9ec4" };
const T1 = "#7fd4d9", T2 = "#94e0e2";
export function azulejos(c, a = T1, b = T2, n = 150) { c.fillStyle = a; c.fillRect(-800, -500, 2700, 3000); c.fillStyle = b; for (let i = -5; i < 13; i++) for (let j = -3; j < 16; j++) p.rectRedondo(c, i * n + 6, j * n + 6, n - 12, n - 12, 14), c.fill(); }
export function espuma(c, x, y, w, t, { n = 13, r = 60 } = {}) { e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < n; i++) { const u = i / (n - 1), X = x + (u - 0.5) * w, Y = y + 16 * Math.sin(i * 2.3) + 7 * Math.sin(t * 5 + i * 1.7), R = r * (0.75 + 0.45 * ((i * 0.618) % 1)); g.moveTo(X + R, Y); g.arc(X, Y, R, 0, Math.PI * 2); } }, "#ffffff", { grosor: 7 }); c.fillStyle = "#ffffff"; p.rectRedondo(c, x - w / 2, y - r * 0.5, w, r, r * 0.4); c.fill(); }
export function burbujas(c, t, { x = 540, y = 1500, w = 900, h = 1000, n = 14, semilla = "b" } = {}) { const r = p.azar(semilla); for (let i = 0; i < n; i++) { const u = (t * r.entre(0.18, 0.4) + r()) % 1, X = x + (r() - 0.5) * w + 24 * Math.sin(t * 2 + i), R = r.entre(14, 44); c.save(); c.globalAlpha *= Math.sin(u * Math.PI); p.circulo(c, X, y - u * h, R); c.fillStyle = "rgba(255,255,255,0.4)"; c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 5; c.stroke(); p.circulo(c, X - R * 0.35, y - u * h - R * 0.35, R * 0.2); c.fillStyle = "#fff"; c.fill(); c.restore(); } }
export function pato(c, x, y, s, ang = 0) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-80, -30); g.quadraticCurveTo(-95, 50, 0, 50); g.quadraticCurveTo(90, 50, 78, -20); g.quadraticCurveTo(20, 0, -80, -30); g.closePath(); }, "#ffd23c"); e.bola(c, 48, -62, 48, "#ffd23c"); e.pieza(c, (g) => p.poligono(g, [[90, -74], [138, -54], [90, -40]]), "#ff7a3d", { grosor: 6 }); c.fillStyle = "#1f1b3d"; p.circulo(c, 60, -74, 8); c.fill(); c.restore(); }); }
// La ducha con Teo cantando. Todo en 1080 de ancho; cx: dónde está él. movilEnMano: con el teléfono.
export function ducha(c, t, { cx = 540, cara = "contento", canta = true, movil = true, manoI, manoD, mira = 0, miraY = 0, vapor = 1, salta = 0 } = {}) {
  azulejos(c);
  e.objeto(c, (c) => { c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 44], ["#c3cbdc", 28]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(cx + 420, 300); c.lineTo(cx + 420, 520); c.quadraticCurveTo(cx + 420, 560, cx + 340, 560); c.stroke(); } e.pieza(c, (g) => p.poligonoRedondo(g, [[cx + 170, 640], [cx + 220, 560], [cx + 350, 560], [cx + 400, 640]], 20), "metal"); });
  c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 9; c.lineCap = "round"; for (let i = 0; i < 22; i++) { const x = cx + 190 + (i % 11) * 19, u = (t * 2.6 + i * 0.37) % 1, y = 660 + u * 900; c.beginPath(); c.moveTo(x - u * 120, y); c.lineTo(x - u * 120 - 8, y + 60); c.stroke(); }
  if (vapor > 0) for (let i = 0; i < 5; i++) { const u = (t * 0.25 + i / 5) % 1; c.save(); c.globalAlpha = 0.28 * vapor * Math.sin(u * Math.PI); c.fillStyle = "#fff"; p.circulo(c, cx - 450 + i * 230 + 40 * Math.sin(t + i), 1400 - u * 900, 120 + 60 * u); c.fill(); c.restore(); }
  burbujas(c, t, { x: cx, n: 14 });
  const ritmo = canta ? Math.sin(t * 8) : 0;
  const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x: cx + 26 * ritmo, suelo: 1930 - 18 * Math.abs(ritmo) - salta, alto: 1240, quien: TEO_DUCHA, pose: "quieto", cara, habla: canta, mira, miraY, giro: 0.07 * ritmo, t, manoI: manoI ?? [cx - 260 + 40 * ritmo, 1150 - 30 * ritmo], manoD: manoD ?? [cx + 250, 1230 + 12 * ritmo] })));
  if (movil) telefono(c, r.manoD[0] + 6, r.manoD[1] - 80, 230, 0.12 + 0.05 * ritmo);
  // espuma en el pelo y hasta el pecho, y la bañera
  espuma(c, r.cabeza[0], r.cabeza[1] - r.radio * 0.98, r.radio * 1.2, t, { n: 6, r: 58 });
  e.objeto(c, (c) => { e.caja(c, cx - 640, 1610, 1280, 520, 90, "#ffffff"); e.caja(c, cx - 680, 1570, 1360, 86, 43, "#f1f5ff"); }); espuma(c, cx, 1530, 1150, t, { n: 17, r: 82 });
  pato(c, cx - 330 + 20 * Math.sin(t * 2), 1440 + 12 * Math.sin(t * 5), 1, 0.12 * Math.sin(t * 4));
  return r;
}
export function notas(c, x, y, t, { n = 5, color = "#ffffff" } = {}) { for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1; c.save(); c.globalAlpha = Math.sin(u * Math.PI); c.translate(x + (i % 2 ? 1 : -1) * (60 + 220 * u) * (0.6 + 0.1 * i), y - 340 * u); c.rotate(0.3 * Math.sin(t * 5 + i)); texto(c, 0, 0, i % 2 ? "♪" : "♫", 120, { color, contorno: "#1f1b3d" }); c.restore(); } }
export function telefono(c, x, y, h, ang = 0, { fondo = "#dfeaff", dentro } = {}) { const w = h * 0.54; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); e.caja(c, -w / 2, -h / 2, w, h, h * 0.1, "#23233f", { grosor: Math.max(5, h * 0.028) }); e.caja(c, -w * 0.42, -h * 0.43, w * 0.84, h * 0.86, h * 0.06, fondo, { plano: true, sinBorde: true }); if (dentro) dentro(c, w, h); else { c.fillStyle = "#e6e6f0"; p.rectRedondo(c, -w * 0.34, -h * 0.3, w * 0.5, h * 0.13, h * 0.05); c.fill(); c.fillStyle = "#3f8cff"; p.rectRedondo(c, -w * 0.12, -h * 0.1, w * 0.46, h * 0.13, h * 0.05); c.fill(); } c.restore(); }); }
// El comedor de Lola: la ventana de noche, el cuadro, la lámpara y, aparte, la mesa puesta (mesa(c)).
export function comedor(c, t, { luz = 1, viento = 0 } = {}) {
  c.fillStyle = "#ffb997"; c.fillRect(-800, -500, 2700, 3000); c.fillStyle = "#ffc9ad"; for (let i = -4; i < 14; i++) c.fillRect(i * 140, -500, 70, 2100);
  e.objeto(c, (c) => { e.caja(c, 90, 610, 330, 430, 24, "#ffffff"); c.save(); p.rectRedondo(c, 116, 636, 278, 378, 12); c.clip(); c.fillStyle = "#2a2f63"; c.fillRect(100, 600, 340, 460); c.fillStyle = "#ffe9a8"; p.circulo(c, 320, 720, 38); c.fill(); for (let i = 0; i < 9; i++) { c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i); p.circulo(c, 130 + ((i * 97) % 260), 660 + ((i * 61) % 200), 5); c.fill(); } c.globalAlpha = 1; c.fillStyle = "#171b40"; for (let i = 0; i < 5; i++) c.fillRect(110 + i * 62, 900 - ((i * 37) % 80), 54, 200); c.restore(); e.caja(c, 246, 636, 18, 378, 4, "#ffffff", { plano: true, grosor: 5 }); });
  for (const [x, m] of [[70, 1], [440, -1]]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 60, 580); g.lineTo(x + 60, 580); g.quadraticCurveTo(x + m * 30 + viento * 120, 860, x + 40 + viento * 190, 1120); g.lineTo(x - 70 + viento * 190, 1120); g.closePath(); }, "#ff5c8a");
  e.caja(c, 20, 556, 470, 30, 15, "#8a5a44");
  c.fillStyle = "#a9623f"; c.fillRect(-800, 1600, 2700, 1000); c.fillStyle = "#96542f"; for (let i = 0; i < 5; i++) c.fillRect(-800, 1660 + i * 80 + i * i * 6, 2700, 8);
  c.strokeStyle = e.color.contorno; c.lineWidth = 9; c.beginPath(); c.moveTo(740, -400); c.lineTo(740 + 40 * viento * Math.sin(t * 9), 600); c.stroke(); e.pieza(c, (g) => p.poligonoRedondo(g, [[690, 590], [790, 590], [870, 710], [610, 710]], 20), "#17b3a3");
  if (luz > 0) { c.save(); c.globalAlpha = 0.25 * luz; c.fillStyle = "#fff6b8"; p.poligono(c, [[630, 715], [850, 715], [1120, 1700], [360, 1700]]); c.fill(); c.restore(); }
}
export function mesa(c, t, { y = 1400, humo = 1, vela = 1, x = 540, w = 860 } = {}) {
  e.objeto(c, (c) => { e.caja(c, x - w * 0.36, y + 60, 46, 420, 10, "#8a5a44"); e.caja(c, x + w * 0.36 - 46, y + 60, 46, 420, 10, "#8a5a44"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); for (let i = 0; i <= 10; i++) g.lineTo(x + w / 2 - (w / 10) * i, y + (i % 2 ? 170 : 130) + 8 * Math.sin(t * 2 + i)); g.closePath(); }, "#ffffff"); c.fillStyle = "#ff5c5c"; c.fillRect(x - w / 2 + 10, y + 26, w - 20, 16); });
  for (const s of [-1, 1]) e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, x + s * w * 0.27, y - 6, 128, 34), "#eef2ff"); e.pieza(c, (g) => { g.beginPath(); g.arc(x + s * w * 0.27, y - 14, 78, Math.PI, 0); g.closePath(); }, "#ffb03a"); });
  if (humo > 0) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = humo * 0.8 * Math.sin(u * Math.PI); c.strokeStyle = "#fff"; c.lineWidth = 13; c.lineCap = "round"; const X = x + s * w * 0.27 + (i - 1) * 34, Y = y - 110 - 130 * u; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + 24, Y - 24, X, Y - 48); c.quadraticCurveTo(X - 24, Y - 72, X, Y - 96); c.stroke(); c.restore(); }
  e.objeto(c, (c) => { const h = 150 * vela + 14; e.caja(c, x - 20, y - h, 40, h, 8, "#ff7fa8"); e.caja(c, x - 52, y - 16, 104, 24, 12, "#ffc93c"); if (vela > 0.12) e.pieza(c, (g) => p.gota(g, x + 3 * Math.sin(t * 14), y - h - 30, 22 + 3 * Math.sin(t * 19)), "#ffb03a", { grosor: 5 }); });
}
export function reloj(c, x, y, r, horas, { ang = 0 } = {}) {   // horas: 7,5 son las 7:30
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); e.bola(c, 0, 0, r, "#ffffff"); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 12; i++) { c.save(); c.rotate((i * Math.PI) / 6); c.fillRect(-r * 0.03, -r * 0.88, r * 0.06, r * (i % 3 ? 0.1 : 0.17)); c.restore(); } c.lineCap = "round"; for (const [a, L, w, col] of [[(horas / 12) * Math.PI * 2, 0.48, 0.12, "#1f1b3d"], [horas * Math.PI * 2, 0.72, 0.08, "#ff3b4e"]]) { c.strokeStyle = col; c.lineWidth = r * w; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * r * L, -Math.cos(a) * r * L); c.stroke(); } e.bola(c, 0, 0, r * 0.08, "#1f1b3d", { plano: true, sinBorde: true }); c.restore(); });
}
// Un globo de chat grande con su cola. (x, y): su centro. mio: el azul, con la cola a la derecha.
export function bocadillo(c, x, y, s, tam, { k = 1, mio = false, ang = 0, hora } = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra("fuerte", tam); const w = c.measureText(s).width + tam * 1.1, h = tam * (hora ? 2.2 : 1.7), m = mio ? 1 : -1;
  e.objeto(c, (c) => { e.pieza(c, (g) => { p.rectRedondo(g, -w / 2, -h / 2, w, h, h * 0.36); g.moveTo(m * (w / 2 - h * 0.5), h / 2 - 6); g.lineTo(m * (w / 2 + h * 0.08), h / 2 + h * 0.24); g.lineTo(m * (w / 2 - h * 0.12), h / 2 - h * 0.3); g.closePath(); }, mio ? "#3f8cff" : "#ffffff"); texto(c, 0, hora ? -tam * 0.22 : tam * 0.05, s, tam, { color: mio ? "#fff" : "#1f1b3d" }); if (hora) texto(c, w / 2 - tam * 0.4, tam * 0.66, hora, tam * 0.42, { color: mio ? "#dbe8ff" : "#8187a8", alinea: "right" }); }); c.restore();
}
export function mensaje(c, n, k, { y = 600 } = {}) { if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); c.rotate(-0.03); e.objeto(c, (c) => { e.caja(c, -270, -58, 540, 116, 34, "#ff3b4e"); texto(c, 0, 4, `MESSAGE ${n}`, 84, { color: "#ffffff" }); }); c.restore(); }
export function puerta(c, x, y, w, h, abre, { color = "#17b3a3", fondo = "#2a2f63", dentro } = {}) {   // (x, y): el centro de su base; abre: de 0 a 1
  e.objeto(c, (c) => e.caja(c, x - w / 2 - 34, y - h - 34, w + 68, h + 40, 18, "#ffffff")); c.save(); c.beginPath(); c.rect(x - w / 2, y - h, w, h); c.clip(); c.fillStyle = fondo; c.fillRect(x - w / 2, y - h, w, h); dentro?.(c); c.restore();
  const v = Math.max(0.06, 1 - 0.94 * abre); if (abre < 1) e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[x - w / 2, y - h], [x - w / 2 + w * v, y - h + 46 * abre], [x - w / 2 + w * v, y + 46 * abre], [x - w / 2, y]]), color); c.fillStyle = p.oscurece(color, 0.16); for (const [a, b] of [[0.08, 0.42], [0.54, 0.4]]) { p.rectRedondo(c, x - w / 2 + w * v * 0.16, y - h + h * a + 20 * abre, w * v * 0.68, h * b, 14); c.fill(); } e.bola(c, x - w / 2 + w * v * 0.88, y - h * 0.46 + 24 * abre, 24, "#ffc93c", { grosor: 6 }); });
}
export function secador(c, x, y, s, ang = 0) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(-s, s); e.caja(c, -34, 20, 68, 190, 24, "#ff5c8a"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-110, -70], [90, -70], [190, -44], [190, 44], [90, 70], [-110, 70]], 30), "#ff7fa8"); e.bola(c, -80, 0, 44, "#ffffff", { grosor: 7 }); c.restore(); }); }

// Cuándo empieza la k-ésima vez (0, 1...) que se dice una palabra en una frase.
export const vez = (n, palabra, k = 0) => voz.palabras.filter((w) => w.frase === n && w.dice.toLowerCase().replace(/[^a-z0-9']/g, "") === palabra)[k].desde;
