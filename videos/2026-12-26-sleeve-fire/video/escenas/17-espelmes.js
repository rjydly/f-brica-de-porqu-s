// «Send this to the friend with the big sleeves, and all the candles.» Lola, con unas mangas enormes, entre velas; todas las llamitas llevan babero y la miran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, llama, LOL, vela, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIGO = f.en("friend"), MANGAS = f.en("sleeves"), VELAS = f.en("candles");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [AMIGO, 1.05], [MANGAS, 1.02], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const v = p.rango(t, VELAS - 0.5, VELAS + 0.1); fondo(c, "#4a3a7c", "#523f88", 1960, "#2f2458"); c.fillStyle = "rgba(255,210,120,0.16)"; p.circulo(c, 540, 1600, 760 + 20 * Math.sin(t * 9)); c.fill(); const g = gente(c, LOL, { x: 540, suelo: 2120, alto: 1080, pose: "arriba", cara: t > VELAS ? "susto" : "contento", mira: t > VELAS ? 0.8 * Math.sin(t * 5) : 0, giro: 0.03 * w, t, manoI: [240, 1330 + 20 * w], manoD: [840, 1330 - 20 * w] }); for (const [m, q] of [[g.manoI, -1], [g.manoD, 1]]) { const s = 0.35 + 0.65 * p.rebota(p.rango(t, MANGAS - 0.4, MANGAS)); e.objeto(c, (c) => e.pieza(c, (k) => { k.beginPath(); k.moveTo(m[0] - 46, m[1] + 10); k.lineTo(m[0] + 46, m[1] + 10); k.quadraticCurveTo(m[0] + q * 70 + 80 * s, m[1] + 200, m[0] + 60 + 90 * s + 16 * w, m[1] + 120 + 290 * s); k.quadraticCurveTo(m[0], m[1] + 160 + 330 * s, m[0] - 60 - 90 * s + 16 * w, m[1] + 120 + 290 * s); k.quadraticCurveTo(m[0] + q * 40 - 80 * s, m[1] + 200, m[0] - 46, m[1] + 10); k.closePath(); }, "#a06bff")); } [[90, 2060, 1], [300, 2190, 1.2], [560, 2210, 1.25], [800, 2190, 1.2], [1000, 2060, 1]].forEach(([x, y, s], i) => { const h = 190 * s * p.rebota(p.rango(t, f.desde + i * 0.08, f.desde + 0.3 + i * 0.08)) * (1 + 0.5 * v); vela(c, x, y, s, t, i, 0); llama(c, x, y - 226 * s, h, t + i, { boca: v > 0.3 ? "risa" : "feliz", cejas: v > 0.3 ? 0.6 : 0, miraY: -0.7, mira: (540 - x) / 540 }); });
    if (t > VELAS - 0.15) letrero(c, 540, 850, "smells like dinner", 100, { fondo: "#ffd23f", k: entra(t, VELAS - 0.15), ang: -0.03 });
  });
}
