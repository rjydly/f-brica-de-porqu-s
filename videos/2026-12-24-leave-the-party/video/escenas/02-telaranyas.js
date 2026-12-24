// «Do this wrong, and you’re there until four in the morning.» Las agujas del reloj giran hasta las 4:00; Samir, con telarañas, apretado por la tía Nora, que no lo suelta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, estallido, fiesta, gente, reloj, sombra, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "do@2", MAL = f.en("wrong"), CUATRO = f.en("four");
export function pinta(c, t) {
  const m = p.mezcla(23 * 60, 28 * 60, p.suaviza(p.rango(t, f.desde + 0.1, CUATRO))), h = (m / 60) % 12, w = Math.sin(t * 5), k = p.rango(t, MAL, CUATRO + 0.1), ap = 0.5 + 0.5 * Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1100, zoom: p.recorrido([[f.desde, 1], [CUATRO, 1.08], [f.hasta + 0.5, 1.22]])(t) }, () => {
    fiesta(c, t, { pared: p.mezclaColor("#5a3f9c", "#3a3560", k), raya: p.mezclaColor("#634aa8", "#423d6c", k), luces: k < 0.8 }); reloj(c, 540, 800, 158, Math.floor(h), m % 60, t); estallido(c, 540, 800, 330, p.rango(t, CUATRO, CUATRO + 0.18), "#ffe27a"); sombra(c, 540, 1916, 260); gente(c, SAMIR, { x: 370 - 8 * ap, suelo: 1910, alto: 900, pose: "quieto", cara: k > 0.6 ? "ahogo" : "preocupado", mira: 0.4, giro: -0.06 + 0.03 * w, t }); gente(c, { ...NORA, pelo: NORA.pelo, colorPelo: "#c9cfe2", gafas: true, ropa: "#a06bff", franja: "#ffd0e0" }, { x: 720 - 14 * ap, suelo: 1910, alto: 860, pose: "quieto", cara: "contento", mira: -1, giro: -0.12 + 0.03 * w, t, manoI: [500, 1560 + 10 * ap], manoD: [560, 1640 - 10 * ap] });
    c.save(); c.globalAlpha = k; c.strokeStyle = "#e9ecff"; c.lineWidth = 6; for (const [X, Y, q, n] of [[-20, 1000, 1, 6], [1100, 960, -1, 6]]) { for (let i = 0; i < n; i++) { const a = i * 0.31; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + q * 330 * Math.cos(a), Y + 330 * Math.sin(a)); c.stroke(); } for (let r = 90; r < 340; r += 80) { c.beginPath(); for (let i = 0; i < n; i++) { const a = i * 0.31, x = X + q * r * Math.cos(a), y = Y + r * Math.sin(a); i ? c.quadraticCurveTo(X + q * r * 0.9 * Math.cos(a - 0.155), Y + r * 0.9 * Math.sin(a - 0.155), x, y) : c.moveTo(x, y); } c.stroke(); } } c.beginPath(); c.moveTo(330, 1250); c.lineTo(400, 1130); c.moveTo(340, 1190); c.lineTo(420, 1210); c.stroke(); const ay = 900 + 160 * k + 30 * w; c.beginPath(); c.moveTo(230, 700); c.lineTo(230, ay); c.stroke(); c.restore(); if (k > 0) e.objeto(c, (c) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 8; for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(230, ay + 30); c.quadraticCurveTo(230 + q * 60, ay - 20 + i * 24, 230 + q * 72, ay + 30 + i * 26 + 5 * w); c.stroke(); } e.bola(c, 230, ay + 30, 40, "#4a4a63"); for (const q of [-1, 1]) e.bola(c, 230 + q * 14, ay + 26, 13, "#fff", { grosor: 5 }); });
  });
}
