// Lo que sale en más de una escena: Teo con su ropa de baño, el mar, la playa vista desde el agua, el plano desde arriba con el pasillo de la
// corriente, la espuma, la señal de prohibido y las flechas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

export const TEO = { ...p.GENTE.teo, ropa: "#ff7a3d", franja: "#ffd84d", pantalon: "#2f6fd0", zapatos: "#b97a50" };
export const IRIS = { ...p.GENTE.iris, zapatos: "#eeb083", pantalon: "#7a5cff" };
export const LOLA = { ...p.GENTE.lola, ropa: "#ff3b4e", franja: "#ffffff", pantalon: "#ffc93c", zapatos: "#7d4b32" };   // la socorrista
export const MAR = "#1f86d8", MAR2 = "#3aa0ff", MAR3 = "#7cc8ff", HONDO = "#12549b", ARENA = "#ffdf9e", ARENA2 = "#f2c677", ESPUMA = "#ffffff";

export const sombra = (c, x, y, w) => { c.fillStyle = "rgba(31,27,61,0.22)"; p.ovalo(c, x, y, w, w * 0.16); c.fill(); };

// Una franja de agua con olas: desde y hacia abajo. Se mueve con t.
export function agua(c, y, t, { color = MAR2, alto = 2200, amp = 14, largo = 190, v = 1.4, fase = 0, cresta = true, opacidad = 1 } = {}) {
  const f = (x) => y + amp * Math.sin(x / largo * 2 + t * v + fase) + amp * 0.5 * Math.sin(x / largo * 3.7 - t * v * 1.3 + fase * 2);
  c.save(); c.globalAlpha *= opacidad;
  c.beginPath(); c.moveTo(-600, y + alto); for (let x = -600; x <= 1700; x += 30) c.lineTo(x, f(x)); c.lineTo(1700, y + alto); c.closePath(); c.fillStyle = color; c.fill();
  if (cresta) { c.beginPath(); for (let x = -600; x <= 1700; x += 30) c.lineTo(x, f(x)); c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke(); }
  c.restore();
}
// Rayitas de brillo sobre el mar, entre y0 e y1.
export function brillos(c, y0, y1, t, { n = 16, semilla = "brillo", color = "rgba(255,255,255,0.5)", dir = 1 } = {}) {
  const r = p.azar(semilla); c.save(); c.strokeStyle = color; c.lineCap = "round";
  for (let i = 0; i < n; i++) { const v = r(), y = y0 + (y1 - y0) * v, w = 30 + 90 * v, x = ((r() * 1500 + dir * t * (20 + 50 * v)) % 1500 + 1500) % 1500 - 200; c.lineWidth = 5 + 7 * v; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 10 - 8 * v, x + w, y); c.stroke(); }
  c.restore();
}

export function sombrilla(c, x, y, h, { a = "#ff5c5c", b = "#ffffff", ang = 0.06 } = {}) {
  e.objeto(c, (c) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    e.caja(c, -h * 0.018, -h, h * 0.036, h, 4, "#e9e2d0", { grosor: Math.max(2, h * 0.012) });
    const w = h * 0.55, top = -h * 1.12, casco = (g, x0, x1) => { g.beginPath(); g.moveTo(0, top); g.quadraticCurveTo(x0 * 0.95, top + h * 0.05, x0, -h * 0.68); g.quadraticCurveTo((x0 + x1) / 2, -h * 0.74, x1, -h * 0.68); g.quadraticCurveTo(x1 * 0.95, top + h * 0.05, 0, top); g.closePath(); };
    for (let i = 0; i < 5; i++) e.pieza(c, (g) => casco(g, -w + i * w * 0.4, -w + (i + 1) * w * 0.4), i % 2 ? b : a, { plano: true, grosor: Math.max(2, h * 0.014) });
    c.restore();
  }, { sinSombra: true });
}
export function palmera(c, x, y, h, t) {
  const v = 0.05 * Math.sin(t * 1.6 + x), tx = x + h * 0.14, ty = y - h, g0 = Math.max(2, h * 0.014);
  e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - h * 0.045, y); g.quadraticCurveTo(x - h * 0.02, y - h * 0.6, tx - h * 0.02, ty); g.lineTo(tx + h * 0.025, ty); g.quadraticCurveTo(x + h * 0.06, y - h * 0.5, x + h * 0.05, y); g.closePath(); }, "#a9744a", { grosor: g0 });
  for (const a of [-2.95, -2.3, -1.2, -0.45, 0.15, 3.3]) e.pieza(c, (g) => { const L = h * 0.46, b = a + v, ex = tx + Math.cos(b) * L, ey = ty + Math.sin(b) * L * 0.7 + L * 0.28; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(b) * L * 0.55, ty + Math.sin(b) * L * 0.7 - L * 0.22, ex, ey); g.quadraticCurveTo(tx + Math.cos(b) * L * 0.45, ty + Math.sin(b) * L * 0.55 + L * 0.02, tx, ty + h * 0.03); g.closePath(); }, "#2fae66", { grosor: g0, plano: true });
}
export function torre(c, x, y, h, t, { quien, pose = "sentado", cara = "normal" } = {}) {
  const w = h * 0.42, g = Math.max(2, h * 0.012);
  e.objeto(c, (c) => {
    for (const s of [-1, 1]) e.pieza(c, (k) => p.poligono(k, [[x + s * w * 0.42, y], [x + s * w * 0.52, y], [x + s * w * 0.36, y - h * 0.62], [x + s * w * 0.27, y - h * 0.62]]), "#f4f4f8", { grosor: g });
    for (let i = 1; i < 4; i++) e.caja(c, x - w * 0.42, y - h * 0.15 * i, w * 0.84, h * 0.03, 3, "#dfe4f2", { plano: true, grosor: g });
    if (quien) p.persona(c, e, { x, suelo: y - h * 0.56, alto: h * 0.52, quien, pose, cara, t });
    e.caja(c, x - w * 0.55, y - h * 0.66, w * 1.1, h * 0.13, 8, "#ff3b4e", { grosor: g });
    e.caja(c, x - w * 0.075, y - h * 0.645, w * 0.15, h * 0.1, 2, "#ffffff", { plano: true, sinBorde: true }); e.caja(c, x - w * 0.16, y - h * 0.612, w * 0.32, h * 0.035, 2, "#ffffff", { plano: true, sinBorde: true });
  }, { sinSombra: true });
}
// La playa vista desde el agua. (x, y): el centro de su orilla; k: 1 llena la pantalla; se encoge sin deformarse.
export function playa(c, x, y, k, t, { amiga = true, gente = true, vigia = true, pose = "saluda", cara = "feliz" } = {}) {
  c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = "#8fd6a0"; c.beginPath(); c.moveTo(-1900, 0); c.quadraticCurveTo(-1300, -330, -700, -250); c.quadraticCurveTo(-200, -420, 300, -260); c.quadraticCurveTo(900, -400, 1900, 0); c.fill();
  c.fillStyle = ARENA2; c.fillRect(-9000, -175, 18000, 175); c.fillStyle = ARENA; c.fillRect(-9000, -165, 18000, 130);
  palmera(c, -430, -110, 430, t); palmera(c, 470, -120, 380, t + 2);
  if (vigia) torre(c, 330, -70, 330, t, gente ? { quien: LOLA } : {});
  if (amiga) { sombra(c, -165, -52, 60); e.objeto(c, (c) => p.persona(c, e, { x: -165, suelo: -55, alto: 300, quien: IRIS, pose, cara, t }), { sinSombra: true }); }
  sombrilla(c, 10, -50, 260);
  e.pieza(c, (g) => p.poligono(g, [[50, -72], [190, -72], [210, -42], [40, -42]]), "#3aa0ff", { plano: true, grosor: 4 });
  c.restore();
}

// Quien está en el agua: se dibuja entero y el agua lo tapa desde y. corta: su altura de agua respecto al suelo (0,5: por los hombros).
export function enAgua(c, t, { x, y, alto, hundido = 0.47, color = MAR, espuma = 1, encima, ...resto }) {
  const bota = 10 * Math.sin(t * 2.4 + x), sy = y + bota, ancho = alto * 0.34;
  e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: sy + alto * hundido, alto, t, ...resto }); encima?.(c, r); }, { sinSombra: true });
  c.save(); c.beginPath(); c.moveTo(-600, 2600); c.lineTo(-600, sy);
  for (let X = -600; X <= 1700; X += 30) c.lineTo(X, sy + 9 * Math.sin(X / 70 + t * 3)); c.lineTo(1700, 2600); c.closePath(); c.fillStyle = p.alfa(color, 0.86); c.fill(); c.restore();
  c.save(); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineCap = "round";
  for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; c.globalAlpha = espuma * (1 - u); c.lineWidth = 12 * (1 - u) + 3; c.beginPath(); c.ellipse(x, sy + 12, ancho * (0.75 + u * 0.8), ancho * (0.13 + u * 0.16), 0, 0, Math.PI * 2); c.stroke(); }
  c.restore();
}
// Salpicaduras blancas alrededor de (x, y).
export function salpica(c, x, y, r, t, { n = 9, semilla = 1 } = {}) {
  e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < n; i++) { const u = (t * 1.9 + i * 0.37 + semilla) % 1, a = -Math.PI * (0.12 + 0.76 * ((i * 0.618) % 1)), X = x + Math.cos(a) * r * (0.25 + u), Y = y + Math.sin(a) * r * 1.1 * u + r * 0.9 * u * u, R = r * 0.13 * (1 - u) + 2; g.moveTo(X + R, Y); g.arc(X, Y, R, 0, Math.PI * 2); } }, "#eaf6ff", { plano: true, grosor: 5 });
}

// ---- Desde arriba: la arena abajo, el mar arriba, las olas rompiendo a los lados y el pasillo oscuro en medio.
export const PASILLO = { x: 540, w: 250, orilla: 1420, fin: 640 };
export function planta(c, t, { rio = 1, borde = 0, flechas = 1, gente = true } = {}) {
  const { x, w, orilla, fin } = PASILLO;
  c.fillStyle = "#1a72c4"; c.fillRect(-600, -400, 2300, 3000);
  c.fillStyle = MAR; c.fillRect(-600, 700, 2300, 2000);
  c.fillStyle = MAR2; c.fillRect(-600, 1130, 2300, 1000);
  // el pasillo: agua oscura, estrecha en medio y abierta en la cabeza
  const camino = (g, m = 0) => { g.beginPath(); g.moveTo(x - w * 1.15 - m, orilla + 30); g.quadraticCurveTo(x - w / 2 - m, orilla - 60, x - w / 2 - m, orilla - 200); g.lineTo(x - w / 2 - m, fin + 170); g.quadraticCurveTo(x - w / 2 - m, fin + 40, x - w * 1.05 - m, fin - 20); g.quadraticCurveTo(x, fin - 230, x + w * 1.05 + m, fin - 20); g.quadraticCurveTo(x + w / 2 + m, fin + 40, x + w / 2 + m, fin + 170); g.lineTo(x + w / 2 + m, orilla - 200); g.quadraticCurveTo(x + w / 2 + m, orilla - 60, x + w * 1.15 + m, orilla + 30); g.closePath(); };
  if (rio > 0) { c.save(); c.globalAlpha *= rio; camino(c, 14); c.fillStyle = "#1767b3"; c.fill(); camino(c); c.fillStyle = HONDO; c.fill(); c.restore(); }
  // las olas que rompen a los lados (nunca en el pasillo): bandas de espuma que avanzan hacia la arena
  const parte = (g) => { g.beginPath(); const a = w / 2 + 26; g.rect(-700, 780, 700 + x - a, 900); g.rect(x + a, 780, 1200, 900); };
  c.save(); if (rio > 0.5) { parte(c); c.clip(); }
  for (let i = 0; i < 5; i++) { const u = ((t * 0.16 + i / 5) % 1), y = 850 + u * (orilla - 860), g = 18 + 46 * Math.sin(u * Math.PI);
    c.fillStyle = `rgba(255,255,255,${0.25 + 0.7 * Math.sin(u * Math.PI)})`; c.beginPath(); for (let X = -600; X <= 1700; X += 44) { c.moveTo(X + 34, y); c.arc(X, y + 12 * Math.sin(X / 90 + i * 2), g * (0.55 + 0.2 * Math.sin(X * 0.7 + i)), 0, Math.PI * 2); } c.fill(); }
  c.restore();
  // la arena
  const filo = (g, d) => { g.beginPath(); g.moveTo(-600, 2700); for (let X = -600; X <= 1700; X += 30) g.lineTo(X, orilla + d + 16 * Math.sin(X / 130 + t * 0.9) - 26 * Math.exp(-(((X - x) / 230) ** 2)) * -1); g.lineTo(1700, 2700); g.closePath(); };
  filo(c, -26); c.fillStyle = "rgba(255,255,255,0.9)"; c.fill(); filo(c, 0); c.fillStyle = "#e8bd74"; c.fill(); filo(c, 46); c.fillStyle = ARENA; c.fill();
  // sombrillas y toallas desde arriba
  if (gente) for (const [X, Y, a, b, r] of [[190, 1590, "#ff5c5c", "#ffffff", 74], [860, 1620, "#ffc93c", "#ffffff", 70], [1010, 1560, "#7a5cff", "#ffd8f0", 54]]) {
    e.objeto(c, (c) => { e.caja(c, X + r * 0.7, Y - 30, r * 0.8, r * 1.5, 8, "#3aa0ff", { grosor: 5 }); for (let i = 0; i < 8; i++) e.pieza(c, (g) => { g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, r, (i * Math.PI) / 4, ((i + 1) * Math.PI) / 4); g.closePath(); }, i % 2 ? b : a, { plano: true, grosor: 4 }); });
  }
  // el agua que corre mar adentro
  if (rio > 0 && flechas > 0) { c.save(); c.globalAlpha *= rio * flechas; camino(c); c.clip(); for (let i = 0; i < 9; i++) { const u = (t * 0.55 + i / 9) % 1, X = x + ((i % 3) - 1) * 72, Y = orilla - u * (orilla - fin + 60); c.globalAlpha = rio * flechas * Math.sin(u * Math.PI) * 0.95; chevron(c, X, Y, 26, "#8fd0ff"); } c.restore(); }
  // los bordes amarillos
  if (borde > 0) for (const s of [-1, 1]) { c.save(); c.strokeStyle = e.color.contorno; c.lineCap = "round"; const X = x + s * (w / 2 + 6), y1 = p.mezcla(orilla - 130, fin + 150, borde); for (const [col, g] of [[e.color.contorno, 26], ["#ffc93c", 13]]) { c.strokeStyle = col; c.lineWidth = g; c.setLineDash([54, 36]); c.beginPath(); c.moveTo(X, orilla - 130); c.lineTo(X, y1); c.stroke(); } c.restore(); }
}
export function chevron(c, x, y, r, color, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(-r, r * 0.6); c.lineTo(0, -r * 0.5); c.lineTo(r, r * 0.6); c.strokeStyle = color; c.lineWidth = r * 0.5; c.lineCap = c.lineJoin = "round"; c.stroke(); c.restore(); }
// Teo desde arriba, nadando a crol. ang: hacia dónde va (0: hacia arriba). s: su tamaño (1: unos 230 px de largo).
export function nadador(c, x, y, ang, t, { s = 1, ritmo = 1, nada = 1 } = {}) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  c.fillStyle = "rgba(255,255,255,0.75)"; for (let i = 0; i < 6; i++) { const u = (t * 1.6 * ritmo + i / 6) % 1; c.globalAlpha = (1 - u) * nada; p.circulo(c, (i % 2 ? 1 : -1) * (18 + 16 * u), 130 + 70 * u, 12 + 14 * u); c.fill(); } c.globalAlpha = 1;
  const w = t * 5.4 * ritmo, piel = "#b97a50";
  e.objeto(c, (c) => {
    for (const s of [-1, 1]) { const k = Math.sin(t * 15 * ritmo + s) * 14 * nada; e.pieza(c, (g) => p.rectRedondo(g, s * 21 - 15, 62, 30, 88 + k, 15), piel, { grosor: 6 }); }
    for (const s of [-1, 1]) { const f = nada ? Math.sin(w + (s > 0 ? Math.PI : 0)) : 0.2, hx = s * 48, L = 100, a = nada ? f * 1.15 : 0.2, X = hx + s * (26 + 34 * (1 - Math.abs(f))), Y = -30 - Math.sin(a) * L;
      c.lineCap = "round"; for (const [col, g] of [[e.color.contorno, 44], [piel, 31]]) { c.beginPath(); c.moveTo(hx, -18); c.quadraticCurveTo(hx + s * 42, (Y - 18) / 2, X, Y); c.strokeStyle = col; c.lineWidth = g; c.stroke(); } }
    e.pieza(c, (g) => p.rectRedondo(g, -54, -40, 108, 96, 34), TEO.ropa, { grosor: 6 }); e.caja(c, -51, 0, 102, 20, 4, TEO.franja, { plano: true, sinBorde: true });
    e.pieza(c, (g) => p.rectRedondo(g, -48, 46, 96, 46, 18), TEO.pantalon, { grosor: 6 });
    e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < 9; i++) { const b = (i / 9) * Math.PI * 2; g.moveTo(Math.cos(b) * 34 + 24, -72 + Math.sin(b) * 34); g.arc(Math.cos(b) * 34, -72 + Math.sin(b) * 34, 24, 0, Math.PI * 2); } g.moveTo(40, -72); g.arc(0, -72, 40, 0, Math.PI * 2); }, TEO.colorPelo, { grosor: 6, plano: true });
  }, { sinSombra: true });
  c.restore();
}
// La gorra de natación de quien compite, sobre su cabeza (r: lo que devuelve p.persona).
export function gorra(c, r, color) {
  const [x, y] = r.cabeza, R = r.radio;
  e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - R * 1.03, y - R * 0.2); g.bezierCurveTo(x - R * 1.02, y - R * 1.45, x + R * 1.02, y - R * 1.45, x + R * 1.03, y - R * 0.2); g.quadraticCurveTo(x, y - R * 0.62, x - R * 1.03, y - R * 0.2); g.closePath(); }, color);
  c.fillStyle = "#ffffff"; p.estrella(c, x, y - R * 0.86, 5, R * 0.2, R * 0.09); c.fill();
}
// La señal roja de prohibido, con su centro en (x, y). k: de 0 a 1, para que salte.
export function prohibido(c, x, y, r, k) {
  if (k <= 0) return;
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(k, k); const s = (g) => { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.moveTo(-r * 0.7, -r * 0.7); g.lineTo(r * 0.7, r * 0.7); }; s(c); c.lineWidth = r * 0.3; c.strokeStyle = e.color.contorno; c.lineCap = "round"; c.stroke(); c.lineWidth = r * 0.2; c.strokeStyle = e.color.mal; s(c); c.stroke(); c.restore(); });
}
// Una flecha gorda por los puntos dados; u: hasta dónde ha crecido.
export function camino(c, puntos, u, color, { g = 30, punta = 62 } = {}) {
  if (u <= 0.02) return;
  const largo = [0]; for (let i = 1; i < puntos.length; i++) largo.push(largo[i - 1] + Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]));
  const L = largo.at(-1) * u, pts = [puntos[0]]; let a = 0;
  for (let i = 1; i < puntos.length; i++) { const k = Math.min(1, (L - largo[i - 1]) / (largo[i] - largo[i - 1])); if (k <= 0) break; a = Math.atan2(puntos[i][1] - puntos[i - 1][1], puntos[i][0] - puntos[i - 1][0]); pts.push([p.mezcla(puntos[i - 1][0], puntos[i][0], k), p.mezcla(puntos[i - 1][1], puntos[i][1], k)]); }
  const [x, y] = pts.at(-1), tri = (m) => { c.beginPath(); c.moveTo(x + Math.cos(a) * (punta * 0.75 + m), y + Math.sin(a) * (punta * 0.75 + m)); c.lineTo(x + Math.cos(a + 2.25) * (punta * 0.8 + m), y + Math.sin(a + 2.25) * (punta * 0.8 + m)); c.lineTo(x + Math.cos(a - 2.25) * (punta * 0.8 + m), y + Math.sin(a - 2.25) * (punta * 0.8 + m)); c.closePath(); };
  c.save(); c.lineCap = c.lineJoin = "round";
  for (const [col, w, m] of [[e.color.contorno, g + 18, 12], [color, g, 0]]) { c.strokeStyle = c.fillStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.stroke(); tri(m); c.fill(); }
  c.restore();
}
