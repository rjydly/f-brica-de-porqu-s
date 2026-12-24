// «So you try the door. It won’t move. The lake is leaning on it, like four people pushing from outside.» Empuja con las manos, con el hombro y con el pie; la cámara sale: cuatro gigantes de agua empujan desde fuera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA2, AGUA3, NORA, agua, aguaDentro, alVolante, burbujas, cabina, tiembla } from "../comun.js";
const f = voz.frase(4), g = voz.frase(5);
export const empieza = "so@4", EMPUJA = [f.en("try") + 0.05, f.en("door"), f.en("won't"), f.en("move")], SALE = g.desde - 0.1, GENTE = [g.en("four"), g.en("four") + 0.14, g.en("people") + 0.05, g.en("people") + 0.2], APRIETA = g.en("pushing");
function dentro(c, t) {
  const golpe = EMPUJA.reduce((s, T) => s + p.latido(t, T + 0.06, 0.22), 0), [dx] = tiembla(t, EMPUJA[EMPUJA.filter((T) => t >= T).length - 1] ?? 0, 0.3, 14);
  p.pantalla(c, { x: 600 + dx, y: 1020, zoom: p.entre(t, f.desde, f.hasta, 1.06, 1.18, p.suaviza) }, () => {
    cabina(c, t, { ladea: 0.05, fuera: 660 });
    // la manilla de la puerta
    e.objeto(c, (c) => { c.save(); c.translate(955, 1240); c.rotate(0.5 * golpe); e.caja(c, -80, -24, 130, 48, 20, "metal"); c.restore(); });
    const hombro = t > EMPUJA[2]; e.objeto(c, (c) => alVolante(c, t, { x: 560 + (hombro ? 170 : 60) * golpe, pose: "quieto", cara: t < EMPUJA[1] ? "enfado" : t < EMPUJA[2] ? "dolor" : "grito", mira: 1, giro: (hombro ? 0.2 : 0.07) * golpe, sudor: true, manoD: [860 + 60 * golpe, 1330], manoI: [650 + 60 * golpe, 1420] }));
    aguaDentro(c, 1420, t);
    for (const T of EMPUJA) { const u = p.rango(t, T, T + 0.22); if (u > 0 && u < 1) e.pieza(c, (h) => p.estrella(h, 940, 1200, 9, 160 * p.llega(u), 74 * p.llega(u), t), "#ffc93c"); }
  });
}
// un gigante de agua que empuja hacia la izquierda
function gigante(c, x, y, h, t, i, aprieta) {
  const b = Math.sin(t * 11 + i * 1.4) * 16 * (0.5 + aprieta); c.save(); c.translate(x - 26 * aprieta + b, y); c.rotate(-0.03 - 0.06 * aprieta);
  e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-h * 0.2, 0); g.quadraticCurveTo(-h * 0.26, -h * 0.62, -h * 0.14, -h * 0.74); g.quadraticCurveTo(-h * 0.16, -h, 0, -h); g.quadraticCurveTo(h * 0.17, -h, h * 0.15, -h * 0.74); g.quadraticCurveTo(h * 0.27, -h * 0.5, h * 0.24, 0); for (let k = 0; k < 4; k++) g.quadraticCurveTo(h * (0.18 - k * 0.11), h * (k % 2 ? -0.05 : 0.06), h * (0.13 - k * 0.11), 0); g.closePath(); }, i % 2 ? AGUA2 : AGUA3);
    for (const s of [0, 1]) { c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, h * 0.15], [i % 2 ? AGUA2 : AGUA3, h * 0.115]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-h * 0.08, -h * (0.6 - s * 0.12)); c.lineTo(-h * 0.42, -h * (0.62 - s * 0.16)); c.stroke(); } }
    for (const s of [-0.085, 0.025]) { e.bola(c, h * s, -h * 0.86, h * 0.042, "#fff", { plano: true, grosor: 4 }); c.fillStyle = "#1f1b3d"; p.circulo(c, h * (s - 0.014), -h * 0.86, h * 0.02); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = h * 0.022; c.beginPath(); c.moveTo(h * (s - 0.05), -h * (s < 0 ? 0.95 : 0.925)); c.lineTo(h * (s + 0.05), -h * (s < 0 ? 0.925 : 0.95)); c.stroke(); }
    c.beginPath(); c.moveTo(-h * 0.08, -h * 0.76); c.lineTo(h * 0.03, -h * 0.76); c.stroke(); }); c.restore();
}
function fuera(c, t) {
  const n = GENTE.filter((T) => t >= T).length, ap = p.suaviza(p.rango(t, APRIETA, APRIETA + 0.25)), [dx] = tiembla(t, APRIETA, 1.2, 9);
  p.pantalla(c, { x: 540 + dx, y: 960, zoom: p.entre(t, SALE, SALE + 0.6, 1.35, 1, p.llega) }, () => {
    const g0 = c.createLinearGradient(0, 0, 0, 1920); g0.addColorStop(0, "#4fb0f5"); g0.addColorStop(1, "#123f7a"); c.fillStyle = g0; c.fillRect(-700, -400, 2500, 2800);
    c.fillStyle = "rgba(255,255,255,0.12)"; for (let i = 0; i < 5; i++) { const X = 100 + i * 230 + 30 * Math.sin(t + i); p.poligono(c, [[X, -400], [X + 90, -400], [X - 160, 1920], [X - 380, 1920]]); c.fill(); }
    burbujas(c, 540, 1800, 1100, 1300, t, { n: 22 });
    c.fillStyle = "#0e3160"; c.beginPath(); c.moveTo(-700, 1640); c.quadraticCurveTo(200, 1560, 540, 1630); c.quadraticCurveTo(900, 1690, 1800, 1600); c.lineTo(1800, 2600); c.lineTo(-700, 2600); c.fill();
    // el corte: a la izquierda, dentro del coche; en medio, la puerta; a la derecha, el lago
    const emp = Math.max(0, Math.sin(t * 7)) * (1 - ap), px = 560 - 34 * ap + 10 * emp;
    e.objeto(c, (c) => { c.save(); c.beginPath(); c.rect(-700, -400, 700 + px, 3000); c.clip(); e.caja(c, -700, 640, 1500, 1010, 60, "#565c86"); e.caja(c, -60, 1180, 200, 420, 60, "#3a3f5e"); e.caja(c, -700, 600, 1500, 90, 30, "#ff4d4d"); e.caja(c, -700, 1600, 1500, 90, 30, "#ff4d4d"); c.restore(); });
    e.objeto(c, (c) => p.persona(c, e, { x: px - 260, suelo: 1610, alto: 800, quien: NORA, pose: "empuja", cara: ap > 0.5 ? "grito" : "dolor", mira: 1, sudor: true, giro: 0.08 + 0.05 * emp, t }));
    agua(c, 1390, t, { color: "rgba(43,143,224,0.55)", amp: 12, v: 4, cresta: false, hasta: px });
    e.objeto(c, (c) => { c.save(); c.translate(px, 1650); c.rotate(-0.03 * ap); e.caja(c, -40, -1010, 92, 1010, 30, "#ff4d4d"); e.caja(c, -20, -960, 52, 380, 16, "#bfe8ff"); e.caja(c, -78, -500, 60, 34, 14, "metal"); c.restore(); });
    [[1010, 1010, 1640], [860, 900, 1660], [1060, 800, 1690], [890, 700, 1720]].forEach(([X, h, y], i) => { const u = p.rebota(p.rango(t, GENTE[i], GENTE[i] + 0.24)); if (u > 0) gigante(c, p.mezcla(1500, X, u), y, h, t, i, ap); });
    if (n < 4) { const k = p.rebota(p.rango(t, SALE + 0.15, SALE + 0.5)) * (1 - p.rango(t, GENTE[0], GENTE[0] + 0.2)); for (let i = 0; i < 3; i++) { const X = 960 - ((t * 420 + i * 130) % 300); c.save(); c.globalAlpha = k * 0.9; c.lineCap = c.lineJoin = "round"; c.strokeStyle = "#dff2ff"; c.lineWidth = 34; c.beginPath(); c.moveTo(X + 60, 1130 + 0); c.lineTo(X, 1200); c.lineTo(X + 60, 1270); c.stroke(); c.restore(); } }
  });
}
export function pinta(c, t) { t < SALE ? dentro(c, t) : fuera(c, t); }
