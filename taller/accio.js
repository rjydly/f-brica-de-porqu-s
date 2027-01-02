// Movimiento común: sombra, bailar, polvo, rayas, corazones, confeti, letreros, sacudidas y texto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
export const sombra = (c, x, y, w) => { c.fillStyle = "rgba(31,27,61,0.22)"; p.ovalo(c, x, y, w, w * 0.16); c.fill(); };
export function texto(c, x, y, s, tam, { color = "#1f1b3d", contorno, letra = "fuerte", ang = 0, k = 1, alinea = "center" } = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra(letra, tam); c.textAlign = alinea; c.textBaseline = "middle"; c.lineJoin = "round";
  if (contorno) { c.strokeStyle = contorno; c.lineWidth = tam * 0.24; c.strokeText(s, 0, 0); }
  c.fillStyle = color; c.fillText(s, 0, 0); c.restore();
}
export function tiembla(t, t0, dura = 0.35, fuerza = 16) { const k = p.latido(t, t0 + dura * 0.3, dura); return [fuerza * k * Math.sin(t * 90), fuerza * k * Math.cos(t * 77)]; }
export function estallido(c, x, y, r, u, color = "#ffc93c") { if (!(u > 0 && u < 1)) return; const a = r * (0.3 + 0.62 * p.llega(u)), b = a + r * 0.42 * (1 - u * 0.6), w = r * 0.13 * (1 - u); for (let i = 0; i < 12; i++) { const g = i * 0.5236 + 0.2, C = Math.cos(g), N = Math.sin(g), l = i % 2 ? 0.75 : 1; e.pieza(c, (k) => p.poligono(k, [[x + C * a - N * w, y + N * a + C * w], [x + C * b * l, y + N * b * l], [x + C * a + N * w, y + N * a - C * w]]), color, { grosor: 7 }); } }
// Alguien que baila: bota, se balancea y levanta los brazos. fase: para que no vayan todos a la vez.
export function baila(c, t, { x, suelo, alto, fase = 0, fuerza = 1, ...resto }) {
  const w = t * 9 + fase, bota = Math.abs(Math.sin(w)) * alto * 0.055 * fuerza;
  sombra(c, x, suelo + 6, alto * 0.17 * (1 - bota / alto));
  return p.persona(c, e, { x: x + Math.sin(w / 2) * alto * 0.02, suelo: suelo - bota, alto, giro: 0.09 * fuerza * Math.sin(w / 2), pose: "arriba", cara: "contento", t: t + fase, ...resto });
}
export function polvo(c, x, y, r, u, { dir = 1, color = "#d9d3ee" } = {}) {
  if (u <= 0 || u >= 1) return;
  c.save(); c.globalAlpha *= 1 - u; c.fillStyle = color;
  for (let i = 0; i < 7; i++) { p.circulo(c, x + dir * r * (0.3 + i * 0.26) * p.llega(u), y - r * (0.1 + 0.32 * ((i * 0.618) % 1)) * p.llega(u), r * (0.16 + 0.17 * ((i * 0.37) % 1)) * (0.5 + u)); c.fill(); }
  c.restore();
}
// Rayas de velocidad de lado a lado.
export function rayas(c, t, { y0 = 560, y1 = 1500, n = 12, dir = 1, color = "rgba(255,255,255,0.5)", v = 2600 } = {}) {
  const r = p.azar("rayas"); c.save(); c.strokeStyle = color; c.lineCap = "round";
  for (let i = 0; i < n; i++) { const L = r.entre(120, 380), y = r.entre(y0, y1), x = ((((r() * 1700 + dir * t * v * r.entre(0.7, 1.2)) % 1700) + 1700) % 1700) - 350; c.lineWidth = r.entre(5, 13); c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke(); }
  c.restore();
}
export function corazones(c, x, y, t, { n = 6, ancho = 260, alto = 420, tam = 62, desde = -9 } = {}) {
  for (let i = 0; i < n; i++) { const u = (t * 0.75 + i / n) % 1, nace = t - u / 0.75; if (nace < desde) continue; const X = x + (((i * 0.618) % 1) - 0.5) * ancho + 26 * Math.sin(t * 4 + i * 2); c.save(); c.globalAlpha *= Math.min(1, 3 * (1 - u)); const w = tam * (0.6 + 0.5 * ((i * 0.37) % 1)) * p.llega(Math.min(1, u * 4)); if (w > 6) e.pieza(c, (g) => p.corazon(g, X, y - u * alto, w), i % 2 ? "#ff4d9e" : "#ff5c5c", { grosor: 5 }); c.restore(); }
}
export function confeti(c, x, y, t, t0, { n = 40, fuerza = 900, semilla = "conf" } = {}) {
  const u = t - t0; if (u <= 0 || u > 2.6) return; const r = p.azar(semilla);
  for (let i = 0; i < n; i++) { const a = -Math.PI * r.entre(0.12, 0.88), v = fuerza * r.entre(0.45, 1.15), X = x + Math.cos(a) * v * u * (1 - u * 0.16), Y = y + Math.sin(a) * v * u + 760 * u * u; c.save(); c.translate(X, Y); c.rotate(u * r.entre(-9, 9)); c.scale(1, Math.cos(u * r.entre(7, 13))); c.fillStyle = r.uno(["#ff5c5c", "#ffc93c", "#4cc9f0", "#63c132", "#ff4d9e", "#ffffff"]); c.fillRect(-13, -8, 26, 16); c.restore(); }
}
export function letrero(c, x, y, s, tam, { fondo = "#ffffff", color = "#1f1b3d", k = 1, ang = 0 } = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra("fuerte", tam); const w = c.measureText(s).width + tam * 0.9;
  e.objeto(c, (c) => { e.caja(c, -w / 2, -tam * 0.75, w, tam * 1.5, tam * 0.4, fondo); c.fillStyle = color; c.font = e.letra("fuerte", tam); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, tam * 0.05); });
  c.restore();
}
// Tarjetas de resumen: [{ T, dice, color, icono(c, t) }]. Entran cuando se dicen; la última que ha entrado late. icono dibuja en ±130.
export function fichas(c, t, lista, { y0 = 610, tam = 430, hueco = 36 } = {}) {
  const uno = lista.length < 4, n = lista.length, w = uno ? 860 : tam, h = uno ? 290 : tam + 20;
  lista.forEach((q, i) => {
    const k = p.rebota(p.rango(t, q.T - 0.1, q.T + 0.18)); if (t < q.T - 0.1 || k <= 0) return;
    const x = uno ? 540 : 540 + (i % 2 ? 1 : -1) * (tam + hueco) / 2, y = y0 + h / 2 + (uno ? i : Math.floor(i / 2)) * (h + hueco), viva = i === n - 1 || t < lista[i + 1].T, b = viva ? 0.05 * Math.sin((t - q.T) * 12) : 0;
    c.save(); c.translate(x, y); c.rotate((i % 2 ? 0.03 : -0.03) + b * 0.4); c.scale(k * (1 + (viva ? 0.04 : 0)), k * (1 + (viva ? 0.04 : 0)));
    e.objeto(c, (c) => e.caja(c, -w / 2, -h / 2, w, h, 44, q.color)); c.save(); c.translate(uno ? -w / 2 + 160 : 0, uno ? 0 : -50); q.icono?.(c, t); c.restore();
    texto(c, uno ? 110 : 0, uno ? 6 : h / 2 - 72, q.dice, q.tam || (uno ? 96 : 84), { color: "#ffffff", contorno: "#1f1b3d" }); c.restore();
  });
}
// Un aspa o un círculo de prohibido que cae de golpe en (x, y).
export function prohibido(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); for (const [col, w] of [["#1f1b3d", r * 0.34], ["#ff3b4e", r * 0.22]]) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.moveTo(-r * 0.7, -r * 0.7); c.lineTo(r * 0.7, r * 0.7); c.stroke(); } c.restore(); }
// Una flecha gorda de (x, y) hacia ang, de largo L.
export function flecha(c, x, y, L, ang, color, { ancho = 60, k = 1 } = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(ang); const l = L * k, a = ancho; e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[0, -a / 2], [l - a, -a / 2], [l - a, -a * 1.1], [l + a * 0.4, 0], [l - a, a * 1.1], [l - a, a / 2], [0, a / 2]], 12), color)); c.restore(); }
// Los letreros de una escena, uno detrás de otro: [[T, "TEXTO", "#fondo", "#color"], …]. Sale el último que ya ha entrado, del tamaño más grande que cabe.
export function rot(c, t, lista, { y = 850, max = 176, ancho = 940 } = {}) {
  let i = -1; lista.forEach((q, j) => { if (t > q[0]) i = j; }); if (i < 0 || !lista[i][1]) return;
  const [T, s, fondo = "#ffffff", color] = lista[i]; c.save(); c.font = e.letra("fuerte", 100); const w = c.measureText(s).width / 100; c.restore();
  letrero(c, 540, y, s, Math.min(max, ancho / (w + 0.9)), { fondo, color, k: p.rebota(p.rango(t, T, T + 0.18)), ang: i % 2 ? 0.03 : -0.03 });
}
