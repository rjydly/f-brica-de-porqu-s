// «And don’t swat. To a bee, that’s a declaration of war.» Un manotazo que casi roza a una abejita; cambio: la general con casco, el mapa y la corneta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, campo, estallido, gente, nube, prohibido, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", NO = f.en("swat"), GUERRA = f.en("declaration");
export function pinta(c, t) {
  const w = Math.sin(t * 16), n = t > GUERRA - 0.15, [a, b] = tiembla(t, GUERRA, 0.4, 24);
  p.pantalla(c, { x: 540 + a, y: 1110 + b, zoom: n ? p.recorrido([[GUERRA - 0.15, 1.2], [GUERRA + 0.1, 1], [f.hasta + 0.4, 1.14]])(t) : p.recorrido([[f.desde, 1], [NO, 1.1], [GUERRA, 1.16]])(t) }, () => {
    if (!n) { campo(c, t); gente(c, BRUNO, { x: 420, suelo: 1980, alto: 1000, pose: "quieto", cara: "enfado", mira: 1, giro: 0.08 * w, t, manoD: [640 + 40 * w, 1370 + 90 * Math.cos(t * 16)], manoI: [230 - 30 * w, 1420 - 90 * Math.cos(t * 16)] }); abeja(c, 830, 1130 + 90 * Math.sin(t * 7), 1.1, t, { dir: -1, boca: "o", cejas: -0.8, mira: 1 }); prohibido(c, 800, 1240, 170, t > NO ? p.rebota(p.rango(t, NO, NO + 0.16)) : 0); return; }
    c.fillStyle = "#6e7a4a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7a8754"; for (let i = 0; i < 16; i++) { p.ovalo(c, ((i * 317) % 1300) - 100, 560 + ((i * 193) % 1300), 130, 70); c.fill(); } e.objeto(c, (c) => { c.save(); c.translate(540, 900); c.rotate(-0.03); e.caja(c, -430, -230, 860, 460, 20, "#f4e6cf"); c.strokeStyle = "#c9303f"; c.lineWidth = 16; c.setLineDash([44, 28]); c.lineDashOffset = -t * 160; c.beginPath(); c.moveTo(-330, 130); c.quadraticCurveTo(-80, -190, 210, 20); c.stroke(); c.setLineDash([]); e.bola(c, -330, 130, 34, "#ffc93c"); c.restore(); }); gente(c, BRUNO, { x: 800, suelo: 1010, alto: 230, pose: "tiembla", cara: "susto", t }); prohibido(c, 800, 900, 150 + 10 * w, 1); nube(c, 540, 1880, t, { n: 16, rx: 620, ry: 130, s: 0.6 }); abeja(c, 520, 1450, 2.5, t, { cejas: 1.2, boca: Math.sin(t * 12) > 0 ? "o" : "risa", mira: 0.2, extra: (c) => { e.pieza(c, (g) => { g.beginPath(); g.arc(58, -46, 82, Math.PI, 0); g.lineTo(154, -36); g.lineTo(-38, -36); g.closePath(); }, "#4f6b3a", { grosor: 8 }); e.pieza(c, (g) => p.estrella(g, 58, -84, 5, 28, 12, 0), "#ffe27a", { grosor: 5 }); } }); estallido(c, 540, 1400, 760, p.rango(t, GUERRA - 0.15, GUERRA + 0.05), "#ffe27a");
  });
}
