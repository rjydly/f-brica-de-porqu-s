// «Step two. The glass. Walk around with an empty glass. Nobody stops a person who needs water.» Samir avanza con el vaso en alto como una antorcha; la gente se abre como el mar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TODOS, fiesta, gente, gorro, paso, rayas, sombra, vaso } from "../comun.js";
const f = voz.frase(4);
export const empieza = "step@4", VASO = f.en("glass"), ANDA = f.en("walk"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const v = Math.max(0, t - ANDA) * 420, abre = p.suaviza(p.rango(t, ANDA, NADIE)), w = Math.sin(t * 8), g = 1 - p.suaviza(p.rango(t, ANDA - 0.3, ANDA));
  p.pantalla(c, { x: p.mezcla(540, 570, g), y: p.mezcla(1110, 1090, g), zoom: p.recorrido([[f.desde, 1.02], [VASO, 1.12], [ANDA, 1.08], [NADIE, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fiesta(c, t, { dx: -v }); for (let i = 0; i < 6; i++) { const q = i % 2 ? 1 : -1, x = 540 + q * (290 + 140 * abre + 90 * ((i >> 1) % 3)), y = 1610 + 70 * (i >> 1); sombra(c, x, y + 6, 120); const r = gente(c, TODOS[i % 5], { x, suelo: y, alto: 640 + 50 * (i >> 1), pose: abre > 0.1 && abre < 0.95 ? "camina" : "quieto", cara: abre > 0.4 ? "susto" : "contento", mira: -q, giro: 0.12 * q * abre + 0.03 * w, t: t + i * 0.2 }); if (i % 3 === 0) gorro(c, r, "#ff5c9c"); } sombra(c, 540, 1946, 180); const m = [770, 1340 + 12 * w], r = gente(c, SAMIR, { x: 540, suelo: 1940, alto: 940, pose: t > ANDA ? "camina" : "quieto", cara: "listo", mira: 0.6, t, giro: 0.02 * w, manoD: m }); vaso(c, r.manoD[0] + 10, r.manoD[1] + 40, 0.92, t, { cara: t > ANDA ? "risa" : "feliz", mira: -0.5, ang: 0.06 * w }); if (t > ANDA) { c.save(); c.globalAlpha = 0.5 * abre; c.strokeStyle = "#ffe27a"; c.lineWidth = 13; c.lineCap = "round"; for (let i = 0; i < 9; i++) { const a = -3.0 + i * 0.36 + 0.05 * w; c.beginPath(); c.moveTo(780 + 190 * Math.cos(a), 1250 + 190 * Math.sin(a)); c.lineTo(780 + 260 * Math.cos(a), 1250 + 260 * Math.sin(a)); c.stroke(); } c.restore(); } paso(c, t, f.desde + 0.05, 2, g);
  });
}
