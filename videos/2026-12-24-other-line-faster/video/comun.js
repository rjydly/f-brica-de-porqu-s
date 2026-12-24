// El súper de este vídeo: estanterías, las tres cajas en filas, los carros, la caja registradora, el plátano y el abuelo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { sombra, texto } from "./accion.js";
export * from "./accion.js";
export const NORA = { ...p.GENTE.nora }, TEO = { ...p.GENTE.teo }, ABUELO = { ...p.GENTE.abuelo }, IRIS = { ...p.GENTE.iris }, SAMIR = { ...p.GENTE.samir }, LOLA = { ...p.GENTE.lola }, BRUNO = { ...p.GENTE.bruno };
export const GENTE = [IRIS, SAMIR, LOLA, BRUNO, TEO, ABUELO];
export const COLOR = ["#3aa0ff", "#ff5c5c", "#21c063"];   // el de cada caja
export const vez = (n, palabra, k = 0) => voz.palabras.filter((w) => w.frase === n && w.dice.toLowerCase().replace(/[^a-z0-9']/g, "") === palabra)[k].desde;
// Estanterías llenas de cosas de colores. x: cuánto se ha desplazado.
export function estantes(c, { x = 0, y0 = 480, y1 = 1500, filas = 4 } = {}) {
  c.fillStyle = "#ffe3b0"; c.fillRect(-900, -500, 2900, 3000); const h = (y1 - y0) / filas, r = p.azar("estante"), P = 1800;
  c.fillStyle = "#c98a4b"; c.fillRect(-900, y0 - 20, 2900, y1 - y0 + 20); c.fillStyle = "#a96f38"; c.fillRect(-900, y0 - 4, 2900, y1 - y0 - 8);
  for (let f = 0; f < filas; f++) { const y = y0 + (f + 1) * h - 18; for (let X = 0; X < P; ) { const w = r.entre(54, 116), a = r.entre(h * 0.42, h * 0.76), col = r.uno(["#ff7a3d", "#4cc9f0", "#ffc93c", "#63c132", "#ff5c8a", "#a895ff", "#ffffff"]), tipo = r(); const xx = (((X - x) % P) + P) % P - 400; X += w + 12; c.fillStyle = col; if (tipo < 0.3) { p.ovalo(c, xx + w / 2, y - a / 2, w * 0.42, a / 2); c.fill(); } else { p.rectRedondo(c, xx, y - a, w, a, 12); c.fill(); } c.fillStyle = "rgba(255,255,255,0.45)"; c.fillRect(xx + w * 0.2, y - a * 0.62, w * 0.6, a * 0.2); } c.fillStyle = "#e0a868"; c.fillRect(-900, y, 2900, 22); }
}
export function suelo(c, y = 1500, a = "#f4ecdc", b = "#e6d9c0") { c.fillStyle = a; c.fillRect(-900, y, 2900, 1200); c.fillStyle = b; for (let j = 0; j < 5; j++) for (let i = -6; i < 14; i++) if ((i + j) % 2) p.poligono(c, [[540 + (i * 160 - 540) * (1 + j * 0.16), y + j * 110], [540 + ((i + 1) * 160 - 540) * (1 + j * 0.16), y + j * 110], [540 + ((i + 1) * 160 - 540) * (1.16 + j * 0.16), y + (j + 1) * 110], [540 + (i * 160 - 540) * (1.16 + j * 0.16), y + (j + 1) * 110]]), c.fill(); }
// Un carro de la compra mirando a la derecha. (x, y): el suelo bajo su centro; s: 1 son unos 300 de ancho.
export function carro(c, x, y, s, { t = 0, lleno = true, dentro, dir = 1, color = "#c3cbdc" } = {}) {
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s * dir, s);
    if (lleno) for (const [a, b, w, h, col] of [[-84, -300, 60, 130, "#ff7a3d"], [-20, -330, 56, 160, "#63c132"], [40, -290, 70, 120, "#ffc93c"]]) e.caja(c, a, b, w, h, 14, col, { grosor: 6 });
    dentro?.(c);
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, -230], [150, -230], [118, -90], [-100, -90]], 14), color); c.strokeStyle = "#7b86ad"; c.lineWidth = 6; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-130 + i * 46, -226); c.lineTo(-100 + i * 36, -94); c.stroke(); } c.beginPath(); c.moveTo(-120, -182); c.lineTo(138, -182); c.moveTo(-110, -138); c.lineTo(128, -138); c.stroke();
    c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 22], ["#ff5c5c", 12]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-130, -230); c.lineTo(-176, -262); c.stroke(); } c.strokeStyle = e.color.contorno; c.lineWidth = 14; c.beginPath(); c.moveTo(-96, -92); c.lineTo(-104, -46); c.lineTo(112, -46); c.stroke();
    for (const X of [-84, 92]) { e.bola(c, X, -24, 25, "#2f3350", { grosor: 6 }); c.save(); c.translate(X, -24); c.rotate(t * 18 * dir); c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(-12, 0); c.lineTo(12, 0); c.stroke(); c.restore(); } c.restore(); });
}
// La caja registradora con su cinta y su número encendido. (x, y): el centro de su base.
export function caja(c, x, y, s, n, { on = 1, t = 0, cajero } = {}) {
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.caja(c, 96, -620, 22, 400, 8, "metal"); const k = on ? 1 : 0; e.caja(c, 30, -720, 154, 140, 30, k ? COLOR[(n - 1) % 3] : "#4a4f6e"); texto(c, 107, -646, String(n), 110, { color: k ? "#fff" : "#7d84a8" });
    if (cajero) p.persona(c, e, { x: 60, suelo: 40, alto: 420, quien: cajero, cara: "normal", t });
    e.caja(c, -200, -190, 400, 190, 24, "#565c86"); e.caja(c, -210, -214, 420, 44, 18, "#2f3350"); c.fillStyle = "#565c86"; for (let i = 0; i < 6; i++) { const X = -190 + ((i * 66 + t * 90) % 390); c.fillRect(X, -204, 10, 24); } e.caja(c, 110, -300, 96, 96, 14, "#ffffff"); e.caja(c, 122, -288, 72, 44, 6, "#7dffb0", { plano: true, grosor: 4 }); c.restore(); });
}
export function platano(c, x, y, s, ang = 0) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-90, -40); g.quadraticCurveTo(-40, 60, 80, 30); g.quadraticCurveTo(110, 20, 96, -4); g.quadraticCurveTo(0, 0, -62, -66); g.closePath(); }, "#ffd23c"); e.caja(c, -100, -74, 34, 34, 8, "#8a5a44", { plano: true, grosor: 5 }); c.restore(); }); }
export function copa(c, x, y, s, ang = 0) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); for (const k of [-1, 1]) { c.strokeStyle = e.color.contorno; c.lineWidth = 32; c.beginPath(); c.arc(k * 92, -190, 46, 0, 6.283); c.stroke(); c.strokeStyle = "#ffc93c"; c.lineWidth = 17; c.stroke(); } e.pieza(c, (g) => { g.beginPath(); g.moveTo(-104, -270); g.lineTo(104, -270); g.quadraticCurveTo(96, -110, 22, -84); g.lineTo(22, -44); g.lineTo(-22, -44); g.lineTo(-22, -84); g.quadraticCurveTo(-96, -110, -104, -270); g.closePath(); }, "#ffc93c"); e.caja(c, -72, -50, 144, 54, 10, "#8a5a44"); e.pieza(c, (g) => p.estrella(g, 0, -190, 5, 44, 20), "#fff6b8", { grosor: 5 }); c.restore(); }); }
export function caracol(c, x, y, s, t) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); const k = 10 * Math.sin(t * 6); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-120 - k, 0); g.quadraticCurveTo(-60, -40, 40, -34); g.quadraticCurveTo(70, -110, 110, -108); g.quadraticCurveTo(152, -96, 128, -30); g.quadraticCurveTo(120, 0, 90 + k, 0); g.closePath(); }, "#ffb98a"); e.bola(c, -20, -78, 66, "#a895ff"); c.strokeStyle = e.color.contorno; c.lineWidth = 7; c.beginPath(); for (let a = 0; a < 11; a += 0.3) c.lineTo(-20 + Math.cos(a) * (52 - a * 4.5), -78 + Math.sin(a) * (52 - a * 4.5)); c.stroke(); for (const d of [0, 26]) { c.beginPath(); c.moveTo(104 + d * 0.6, -100); c.lineTo(108 + d, -146); c.stroke(); e.bola(c, 108 + d, -150, 11, "#fff", { plano: true, grosor: 5 }); } c.restore(); }); }
export function telarana(c, x, y, r, u) { if (u <= 0) return; c.save(); c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 5; c.translate(x, y); for (let i = 0; i < 5; i++) { const a = 0.05 + i * 0.37; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * u, Math.sin(a) * r * u); c.stroke(); } for (let k = 1; k < 5; k++) { c.beginPath(); for (let i = 0; i < 5; i++) { const a = 0.05 + i * 0.37, R = (k * r * u) / 5; i ? c.quadraticCurveTo(Math.cos(a - 0.18) * R * 0.86, Math.sin(a - 0.18) * R * 0.86, Math.cos(a) * R, Math.sin(a) * R) : c.moveTo(Math.cos(a) * R, Math.sin(a) * R); } c.stroke(); } c.restore(); }
// Las tres colas, una encima de otra, corriendo hacia su caja de la derecha. avance[i]: cuánto se ha movido cada una.
export const FILA_Y = [930, 1290, 1650];
export function tresColas(c, t, avance, { corre = [1, 0, 1], medio, tras, hueco = -1 } = {}) {
  c.fillStyle = "#ffe3b0"; c.fillRect(-900, -500, 2900, 3000);
  FILA_Y.forEach((y, i) => { c.fillStyle = p.alfa(COLOR[i], 0.28); c.fillRect(-900, y - 330, 2900, 352); c.fillStyle = COLOR[i]; c.fillRect(-900, y + 14, 2900, 16); c.fillStyle = "rgba(255,255,255,0.55)"; for (let k = 0; k < 9; k++) { const X = ((k * 230 + avance[i]) % 2070 + 2070) % 2070 - 500; c.fillRect(X, y - 4, 120, 10); }
    if (i === 1 && medio) medio(c, y); else { const P = 6 * 330; for (let k = 0; k < 6; k++) { const X = ((k * 330 + avance[i]) % P + P) % P - 460; if (X < 900 && !(i === hueco && X > 90 && X < 660)) { e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: y, alto: 310, quien: GENTE[(k + i * 2) % 6], pose: corre[i] ? "corre" : "quieto", cara: corre[i] ? "contento" : "enfado", mira: 1, t: t + k * 0.3, ritmo: 1.2 })); carro(c, X + 126, y, 0.52, { t: corre[i] ? t : 0 }); } } }
    tras?.(c, i, y); caja(c, 985, y + 4, 0.5, i + 1, { t: corre[i] ? t * 6 : 0 }); });
}
