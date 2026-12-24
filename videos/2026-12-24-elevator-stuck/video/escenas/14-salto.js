// «Send this to the friend who’d jump at the last second.» Bruno, con casco y rodilleras, ensaya el salto en su salón: tres, dos, uno... salta y atraviesa el techo; quedan las piernas pataleando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, polvo, sombra, texto, tiembla, estallido } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", SALTA = f.en("jump"), FIN = f.en("last");
export function pinta(c, t) {
  const T0 = f.desde, d = (SALTA - T0) / 3, n = Math.floor(p.limita((t - T0) / d, 0, 2.99)), sube = p.rango(t, SALTA, SALTA + 0.22), ag = p.rango(t, SALTA - 0.2, SALTA - 0.02) * (1 - sube), roto = t > SALTA + 0.16, [a, b] = tiembla(t, SALTA + 0.16, 0.5, 38), S = 1800 - 720 * p.llega(sube), al = 900, w = Math.sin(t * 22);
  p.pantalla(c, { x: 540 + a, y: 1050 + b, zoom: p.recorrido([[T0, 1.12], [SALTA - 0.05, 1.22], [SALTA + 0.2, 1], [f.hasta + 0.6, 1.08]])(t) }, () => {
    c.fillStyle = "#7a9bff"; c.fillRect(-900, 600, 2900, 1100); c.fillStyle = "#8caaff"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, 600, 95, 1100); c.fillStyle = "#b5754a"; c.fillRect(-900, 1640, 2900, 1400);
    e.objeto(c, (c) => { e.caja(c, -240, 1240, 460, 380, 70, "#ff9d3c"); e.caja(c, 860, 1060, 340, 560, 16, "#3a8f86"); for (let i = 0; i < 4; i++) e.caja(c, 890 + i * 62, 1100, 50, 150, 6, ["#ff5c5c", "#ffd23c", "#ffffff", "#a06bff"][i]); }); sombra(c, 540, 1810, 200 - 90 * sube);
    const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: 540, suelo: S, alto: al * (1 - 0.08 * ag), quien: BRUNO, pose: roto ? "corre" : sube > 0 ? "salta" : ag > 0.3 ? "agachado" : "quieto", ritmo: roto ? 2.2 : 1, cara: sube > 0 ? "grito" : "listo", mira: 0, miraY: -0.8, giro: roto ? 0.05 * w : 0.05 * Math.sin(t * 9), t, ...(sube > 0 || ag > 0.3 ? {} : { manoI: [400, 1390], manoD: [680, 1390] }) })); const [x, y] = r.cabeza, R = r.radio; e.pieza(c, (g) => { g.beginPath(); g.arc(x, y - R * 0.18, R * 1.1, Math.PI, 0); g.closePath(); }, "#ff3b4e"); c.fillStyle = "#fff"; c.fillRect(x - R * 0.14, y - R * 1.24, R * 0.28, R * 1.02); e.caja(c, x - R * 1.2, y - R * 0.3, R * 2.4, R * 0.2, 14, "#c92a3c"); });
    e.objeto(c, (c) => { e.caja(c, -900, -900, 2900, 1500, 0, "#ffe3b0"); e.caja(c, -900, 560, 2900, 60, 0, "#ffffff"); }); if (roto) { c.strokeStyle = "#8a5a34"; c.lineWidth = 11; c.lineJoin = "round"; for (const [q, y] of [[-1, 520], [1, 540], [-1, 410], [1, 420], [-1, 588], [1, 600]]) { c.beginPath(); c.moveTo(540 + q * 90, 590); c.lineTo(540 + q * 190, y + 40); c.lineTo(540 + q * 230, y + 60); c.lineTo(540 + q * 350, y); c.stroke(); } c.save(); c.beginPath(); c.rect(-900, 588, 2900, 2000); c.clip(); e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: S, alto: al, quien: BRUNO, pose: "corre", ritmo: 2.2, cara: "grito", giro: 0.05 * w, t })); c.restore(); }
    if (sube <= 0) texto(c, 850, 800, String(3 - n), 230, { color: ["#ffffff", "#ffd23c", "#ff5c5c"][n], contorno: "#1f1b3d", k: p.rebota(p.rango(t, T0 + n * d, T0 + n * d + 0.14)), ang: 0.1 }); estallido(c, 540, 600, 420, p.rango(t, SALTA + 0.14, SALTA + 0.34), "#ffffff");
    if (roto) for (let i = 0; i < 12; i++) { const u = p.rango(t, SALTA + 0.16, SALTA + 1.1), x = 540 + (i - 5.5) * 120 * u, y = 620 - 300 * u + 1500 * u * u; if (y < 1840) { c.save(); c.translate(x, y); c.rotate(u * 9 + i); e.pieza(c, (g) => p.poligono(g, [[-26, -18], [24, -26], [30, 16], [-14, 26]]), "#ffe3b0", { grosor: 6 }); c.restore(); } }
  });
}
