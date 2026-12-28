// «Wood doesn't shine back. A wall doesn't shine back. A lens does.» La luz pasa por madera, pared y lente: solo la lente devuelve un destello.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, lluor, fosc, camara, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "wood@4", FUSTA = f.en("wood"), PARET = f.en("wall"), LENT = f.en("lens");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PARET, 1.03], [LENT, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const i = t > f.en("a", 2) - 0.05 ? 2 : t > PARET - 0.25 ? 1 : 0; c.fillStyle = ["#a87a54", "#ecd0ab", "#2b2a45"][i]; c.fillRect(-900, -900, 2900, 3800); if (i === 0) { c.strokeStyle = "#8f6442"; c.lineWidth = 14; for (let k = 0; k < 12; k++) { c.beginPath(); c.moveTo(-100, 500 + k * 160); c.bezierCurveTo(300, 440 + k * 160, 700, 580 + k * 160, 1200, 500 + k * 160); c.stroke(); } p.ovalo(c, 760, 1300, 110, 60); c.stroke(); p.ovalo(c, 760, 1300, 60, 28); c.stroke(); } else if (i === 1) { c.fillStyle = "#e2c198"; for (let k = 0; k < 9; k++) c.fillRect(k * 150, -900, 60, 3800); } else camara(c, 540, 1480, 2.6); const x = i === 2 ? 540 : p.mezcla(240, 820, p.rango(t, i ? PARET - 0.25 : f.desde, i ? f.en("a", 2) : PARET - 0.25)); fosc(c, x, 1480, 330, 0.7); if (i === 2) lluor(c, 540, 1450, 2.2 * entra(t, LENT - 0.15), t); letrero(c, 540, 850, i === 2 ? "a LENS shines" : i ? "wall: nothing" : "wood: nothing", i === 2 ? 122 : 116, { fondo: i === 2 ? "#ffd23f" : "#fff", k: entra(t, i === 2 ? LENT - 0.15 : i ? PARET - 0.1 : f.desde + 0.1), ang: i % 2 ? 0.03 : -0.03 });
  });
}
