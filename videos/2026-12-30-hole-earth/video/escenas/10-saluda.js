// «You waved.» Bruno saluda al pescador... y cae.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, forat, mar, barca, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", SALUDA = f.en("waved");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    mar(c, t); const cau = p.rango(t, SALUDA + 0.45, SALUDA + 0.8); for (let i = 0; i < 3; i++) { c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 12; p.ovalo(c, 680, 1960, 330 + i * 50, 100 + i * 18); c.stroke(); } forat(c, 680, 1960, 280, "#1f5fa8"); c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2880); c.clip(); bru(c, { x: 680, suelo: 2060 + 1200 * cau * cau, alto: 860, pose: "saluda", cara: cau > 0 ? "susto" : "contento", mira: -0.8, t }); c.restore(); barca(c, 210, 1880, t, "duda"); letrero(c, 540, 850, "you WAVED.", 124, { k: entra(t, SALUDA - 0.1), ang: -0.03 });
  });
}
