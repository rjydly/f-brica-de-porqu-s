// «You turn the key. Nothing. You try again. Nothing. Don't try a third time.» La llave gira una vez, dos; a la tercera, prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, letrero, prohibido } from "../comun.js";
const f = voz.frase(3);
export const empieza = "you@3", CLAU = f.en("key"), RES = f.en("nothing"), ALTRA = f.en("again"), TERCERA = f.en("third");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [f.en("don't"), 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3d3b66"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#33315a"; c.fillRect(-900, 1960, 2900, 1200); for (let i = 0; i < 6; i++) { c.fillStyle = "#4a4878"; c.fillRect(-60 + i * 210, 1080, 170, 24); c.fillRect(-60 + i * 210, 1130, 170, 24); } const g1 = p.latido(t, CLAU + 0.05, 0.5), g2 = p.latido(t, ALTRA + 0.05, 0.5), s = 8 * (g1 + g2) * Math.sin(t * 70); e.objeto(c, (c) => { e.bola(c, 540 + s, 1560, 300, "#565c86"); e.bola(c, 540 + s, 1560, 230, "#8d95b3"); e.bola(c, 540 + s, 1560, 150, "#c9cfe0"); }); c.save(); c.translate(540 + s, 1560); c.rotate(-0.5 + 1.2 * Math.max(g1, g2)); e.objeto(c, (c) => { e.caja(c, -26, -110, 52, 220, 14, "#ffd23f"); e.pieza(c, (g) => p.ovalo(g, 0, 30, 130, 90), "#2b2a45"); e.bola(c, 0, 40, 30, "#8d95b3"); }); c.restore(); const d = t > f.en("don't") - 0.05; if (d) prohibido(c, 540, 1560, 330, entra(t, TERCERA - 0.15)); const N = f.en("nothing", 2), i = d ? 3 : t > N - 0.1 ? 2 : t > RES - 0.1 ? 1 : 0; letrero(c, 540, 850, ["come on...", "nothing", "NOTHING", "NOT a 3rd time"][i], [130, 136, 146, 112][i], { fondo: i === 3 ? "#ff3b4e" : "#fff", color: i === 3 ? "#fff" : undefined, k: entra(t, [CLAU - 0.1, RES - 0.1, N - 0.1, TERCERA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
