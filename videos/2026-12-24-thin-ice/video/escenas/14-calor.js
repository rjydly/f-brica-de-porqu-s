// «Then call for help, and get warm and dry.» Teo llama con los dientes castañeteando; le cae una manta encima y el fuego se enciende: se derrite de gusto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TEO, gorro, sombra, texto } from "../comun.js";
const f = voz.frase(13);
export const empieza = "then@13", LLAMA = f.en("call"), CALOR = f.en("warm");
export function pinta(c, t) {
  const m = p.rebota(p.rango(t, CALOR - 0.25, CALOR + 0.1)), fu = 0.35 + 0.65 * p.rebota(p.rango(t, CALOR - 0.05, CALOR + 0.25)), frio = 1 - p.rango(t, CALOR, CALOR + 0.5), x = 390 + 9 * frio * Math.sin(t * 60);
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.14], [CALOR, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#b5754a"; c.fillRect(-500, -400, 2100, 2800); c.strokeStyle = "#9a5f3a"; c.lineWidth = 12; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-500, 300 + i * 120); c.lineTo(1600, 300 + i * 120); c.stroke(); } c.fillStyle = "#7a4a2e"; c.fillRect(-500, 1620, 2100, 900);
    c.save(); c.globalAlpha = 0.3 * fu; c.fillStyle = "#ffc93c"; p.circulo(c, 830, 1420, 560 + 26 * Math.sin(t * 9)); c.fill(); c.restore();
    e.objeto(c, (c) => { e.caja(c, 620, 820, 440, 820, 20, "#8b95b5"); e.caja(c, 590, 780, 500, 80, 16, "#ffffff"); e.caja(c, 690, 1090, 300, 550, 60, "#2f2338"); }); for (const [q, col, s] of [[0, "#ff7a3d", 1], [1, "#ffc93c", 0.66], [2, "#fff6b8", 0.34]]) { const H = 400 * s * fu; e.pieza(c, (g) => { g.beginPath(); g.moveTo(840 - 110 * s, 1610); g.quadraticCurveTo(840 - 130 * s + 20 * Math.sin(t * 13 + q), 1610 - H * 0.6, 840 + 26 * Math.sin(t * 10 + q), 1610 - H); g.quadraticCurveTo(840 + 140 * s + 20 * Math.sin(t * 12 + q), 1610 - H * 0.5, 840 + 110 * s, 1610); g.closePath(); }, col, { plano: true, sinBorde: q > 0 }); } e.caja(c, 720, 1590, 240, 46, 20, "#6b3a24");
    sombra(c, 390, 1766, 200); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x, suelo: 1760, alto: 1060, quien: TEO, pose: "quieto", cara: t < CALOR ? "ahogo" : t < CALOR + 0.45 ? "susto" : "feliz", mira: t < CALOR ? 0 : 0.7, habla: t < CALOR, t, tinte: ["#9fc4ff", 0.22 * frio], manoD: t < CALOR ? [x + 200, 1090] : [x + 90, 1330], manoI: t < CALOR ? undefined : [x - 60, 1340] })); gorro(c, r);
      if (t > CALOR - 0.24) { const y = p.mezcla(-500, 0, m); c.save(); c.translate(x, y); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, 1140); g.quadraticCurveTo(0, 1230, 150, 1140); g.quadraticCurveTo(290, 1300, 260, 1640); g.quadraticCurveTo(0, 1690 + 12 * Math.sin(t * 5), -260, 1640); g.quadraticCurveTo(-290, 1300, -150, 1140); g.closePath(); }, "#21c063"); c.strokeStyle = "#ffffff"; c.lineWidth = 16; for (const q of [-1, 0, 1]) { c.beginPath(); c.moveTo(q * 90, 1215); c.quadraticCurveTo(q * 150, 1400, q * 150, 1640); c.stroke(); } c.restore(); } });
    if (t < CALOR) { e.objeto(c, (c) => p.movil(c, e, r.manoD[0] - 6, r.manoD[1] - 50, 100, (c, { w, h }) => { c.fillStyle = "#21c063"; p.circulo(c, w / 2, h * 0.6, 24); c.fill(); })); for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 12; c.beginPath(); c.arc(r.manoD[0] + 40, r.manoD[1] - 100, 60 + 110 * u, -0.9, 0.4); c.stroke(); } }
    if (t > CALOR + 0.2) for (let i = 0; i < 4; i++) { const u = (t * 0.7 + i / 4) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u); c.fillStyle = "#fff"; p.circulo(c, x - 90 + i * 60 + 20 * Math.sin(t * 3 + i), r.cabeza[1] - r.radio * 1.4 - 180 * u, 18 + 26 * u); c.fill(); c.restore(); }
  });
}
