// «You’re fine, by the way. The air above you takes the hit.» La atmósfera, un portero gordito con guantes, recibe el moco en la barriga y rebota; Teo, debajo, come una manzana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, cosmos, estallido, gente, moco, ojos, sombra, tiembla, tierra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you're@10", BIEN = f.en("fine"), AIRE = f.en("air"), GOLPE = f.en("hit");
export function pinta(c, t) {
  const u = p.rango(t, AIRE - 0.3, GOLPE), v = p.rango(t, GOLPE, f.hasta + 0.5), h = p.latido(t, GOLPE + 0.1, 0.35), [a, b] = tiembla(t, GOLPE + 0.05, 0.4, 24), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1.14], [AIRE, 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    cosmos(c, t); c.fillStyle = "#5ccf7a"; c.beginPath(); c.ellipse(540, 2420, 1100, 640, 0, 0, 7); c.fill(); const Y = 1290 + 40 * h; e.objeto(c, (c) => { c.save(); c.translate(540, Y); c.scale(1 + 0.07 * h, 1 - 0.12 * h); for (const q of [-1, 1]) { tira(c, [q * 340, 20, q * 440, -110, q * (420 + 14 * w), -260], 74, "#9fe0ff"); e.bola(c, q * (420 + 14 * w), -300, 80, "#ff8f3c"); } e.pieza(c, (g) => p.nube(g, 0, 0, 900, 470), "#c4ecff"); ojos(c, 0, -10, 2.1, t, { boca: h > 0.2 ? "o" : v > 0 ? "risa" : "raya", mira: u < 1 ? p.mezcla(0.9, 0.2, u) : 0, miraY: u < 1 ? -1 : 0, cejas: v > 0 ? 0 : 0.7, cierra: h > 0.5 }); c.restore(); }); if (t > AIRE - 0.3) { const x = v > 0 ? 540 - 900 * v : p.mezcla(1050, 560, u), y = v > 0 ? 1000 - 800 * v : p.mezcla(480, 1000, u); moco(c, x, y, 84, t, { ang: v > 0 ? -2.4 - 5 * v : 2.3, boca: v > 0 ? "o" : "risa", cola: v > 0 ? 0.6 : 1 }); } estallido(c, 550, 1040, 560, p.rango(t, GOLPE - 0.02, GOLPE + 0.2), "#ffe04a"); sombra(c, 540, 2066, 130); const r = gente(c, TEO, { x: 540, suelo: 2060, alto: 560, pose: "saluda", cara: "contento", mira: 0, giro: 0.05 * w, t }); void r;
  });
}
