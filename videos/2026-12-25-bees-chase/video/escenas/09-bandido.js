// «So cover your face. Your shirt will do. Just leave your eyes free.» Bruno se sube la camiseta hasta la nariz como un bandido; una abeja le compara con un cartel de «se busca».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, campo, estallido, gente, nube, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "so@9", CAMISETA = f.en("shirt"), OJOS = f.en("eyes");
export function tapa(c, r, k, col = "#4b7bec", franja = "#bfe3ff") { if (k <= 0) return; const [x, y] = r.cabeza, R = r.radio, yo = p.mezcla(y + R * 1.25, y + R * 0.16, k); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - R * 1.02, yo); g.quadraticCurveTo(x, yo + R * 0.18, x + R * 1.02, yo); g.lineTo(x + R * 0.8, y + R * 1.36); g.lineTo(x - R * 0.8, y + R * 1.36); g.closePath(); }, col); c.strokeStyle = franja; c.lineWidth = R * 0.11; c.beginPath(); c.moveTo(x - R * 0.9, yo + R * 0.2); c.quadraticCurveTo(x, yo + R * 0.38, x + R * 0.9, yo + R * 0.2); c.stroke(); }); }
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, CAMISETA - 0.3, CAMISETA + 0.1)), w = Math.sin(t * 9), o = p.latido(t, OJOS, 0.35);
  p.pantalla(c, { x: 540, y: p.mezcla(1110, 1060, k), zoom: p.recorrido([[f.desde, 1], [CAMISETA, 1.1], [OJOS, 1.2], [f.hasta + 0.4, 1.3]])(t) }, () => {
    campo(c, t, { dx: -(t - f.desde) * 700 }); nube(c, 150, 1020, t, { n: 7, rx: 130, ry: 230, s: 0.5 }); nube(c, 960, 1020, t, { n: 7, rx: 120, ry: 240, s: 0.5, dir: -1, semilla: "z" }); const r = gente(c, BRUNO, { x: 540, suelo: 2010 - 24 * Math.abs(w), alto: 1080, pose: "quieto", cara: k > 0.6 ? "listo" : "susto", mira: k > 0.6 ? 0.8 * Math.sin(t * 5) : 0, giro: 0.05 * w, t, manoI: [p.mezcla(400, 392, k), p.mezcla(1560, 1310, k)], manoD: [p.mezcla(680, 688, k), p.mezcla(1560, 1310, k)] }); tapa(c, r, k); e.objeto(c, (c) => { if (k > 0.2) for (const q of [r.manoI, r.manoD]) e.bola(c, q[0], q[1], 44, "#ffd2b0"); }); if (o > 0) { c.strokeStyle = "#ffe27a"; c.lineWidth = 15; c.lineCap = "round"; const [x, y] = r.cabeza, R = r.radio; for (let i = 0; i < 12; i++) { const a = i * 0.5236; c.globalAlpha = o; c.beginPath(); c.moveTo(x + R * 1.35 * Math.cos(a), y + R * 1.2 * Math.sin(a)); c.lineTo(x + R * 1.65 * Math.cos(a), y + R * 1.5 * Math.sin(a)); c.stroke(); } c.globalAlpha = 1; }
  });
}
