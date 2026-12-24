// «The air won’t run out either. So, breathe.» Teo aguanta la respiración: se hincha, morado, hasta tocar las paredes; en «breathe» se desinfla y sale volando como un globo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PUERTA, SAMIR, TEO, cabina, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "the@8", RESPIRA = f.en("breathe");
export function pinta(c, t) {
  const h = p.recorrido([[f.desde, 0.25], [f.en("either"), 0.85], [RESPIRA - 0.05, 1], [RESPIRA + 0.45, 0]])(t), w = Math.sin(t * 9), s = t > RESPIRA, u = p.rango(t, RESPIRA, f.hasta + 0.35), X = 540 + (s ? 200 * Math.sin(u * 7) * (1 - u) : 6 * Math.sin(t * 40) * h), Y = 1780 - (s ? 330 * Math.sin(Math.PI * Math.min(1, u * 1.1)) : 60 * h);
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.16], [RESPIRA, 1.06], [RESPIRA + 0.2, 0.96], [f.hasta + 0.4, 1.04]])(t) }, () => {
    cabina(c, t); sombra(c, X, 1790, 190 - 60 * p.rango(1780 - Y, 0, 330)); [[130, NORA, 800, 1], [950, SAMIR, 830, -1]].forEach(([x, q, a, m], i) => { sombra(c, x, 1786, 150); e.objeto(c, (c) => p.persona(c, e, { x: x - m * 60 * h, suelo: 1780, alto: a, quien: q, pose: "quieto", cara: s ? "susto" : "duda", mira: m, miraY: s ? -0.6 : 0, giro: -m * 0.1 * h, t: t + i })); });
    c.save(); c.translate(X, Y - 440); if (s) c.rotate(Math.sin(u * 14) * 0.7 * (1 - u)); c.translate(-X, -(Y - 440)); e.objeto(c, (c) => { const M = 190 + 120 * h, r = p.persona(c, e, { x: X, suelo: Y, alto: 880, quien: TEO, pose: "quieto", cara: s ? "ahogo" : "enfado", tinte: ["#8a5cff", 0.55 * h], mira: s ? 0 : Math.sin(t * 6), t, manoI: [X - Math.min(230, M), Y - 400], manoD: [X + Math.min(230, M), Y - 400] }); if (h > 0.05) { const R = 120 + 190 * h; e.pieza(c, (g) => p.ovalo(g, X, Y - 330, R, 110 + 110 * h), TEO.ropa); c.save(); c.beginPath(); p.ovalo(c, X, Y - 330, R - 6, 104 + 110 * h); c.clip(); c.fillStyle = TEO.franja ?? "#fff"; c.fillRect(X - 400, Y - 350, 800, 44); c.restore(); const [a, b] = r.cabeza; for (const q of [-1, 1]) e.bola(c, a + q * r.radio * 0.62, b + r.radio * 0.42, r.radio * 0.34 * h + 4, p.mezclaColor("#b0713f", "#8a5cff", 0.55 * h), { grosor: 6 }); } }); c.restore();
    if (s) for (let i = 0; i < 9; i++) { const q = (t * 2.4 + i / 9) % 1, a = i * 0.7 + t; c.save(); c.globalAlpha = (1 - q) * (1 - u * 0.6); c.fillStyle = "#ffffff"; p.nube(c, X + Math.cos(a) * 300 * q - 50, Y - 640 + Math.sin(a) * 240 * q, 110, 60); c.fill(); c.restore(); }
  });
}
