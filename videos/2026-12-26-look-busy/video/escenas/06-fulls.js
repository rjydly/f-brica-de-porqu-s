// «Step three. Two screens. On one, a spreadsheet. On the other, a bigger spreadsheet.» Dos pantallas: una hoja de cálculo normal y, al lado, otra enorme y musculosa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, oficina, hoja, monitor, mesa, texto, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "step@6", DOS = f.en("two"), UNA = f.en("one"), ALTRA = f.en("other"), GRAN = f.en("bigger");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [UNA, 1.02], [GRAN, 1.03], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rebota(p.rango(t, UNA - 0.1, UNA + 0.2)), v = p.rebota(p.rango(t, GRAN - 0.25, GRAN + 0.1)); oficina(c, t, { a: "#e6d9ff", b: "#dccbfc", s: "#a48fd8" }); mesa(c, 1960, "#8a6ad0"); if (v < 0.05) { monitor(c, 280, 1650, 0.92, (c) => { if (u > 0) hoja(c, 0, 0, 440 * u, 340 * u, t, { boca: "feliz", mira: 0.6 }); }); monitor(c, 800, 1650, 0.92, (c) => { c.fillStyle = "#23233f"; c.fillRect(-300, -200, 600, 400); if (t > ALTRA - 0.1) texto(c, 0, 0, "...", 200, { color: "#fff" }); }); } else { monitor(c, 210, 1690, 0.74, (c) => hoja(c, 0, 0, 440, 340, t, { boca: "o", cejas: -0.8, mira: 0.9, miraY: -0.4 })); hoja(c, 650, 1530, 520 * v, 760 * v, t, { boca: "risa", cejas: 0.8, mira: -0.6, musculo: v }); } letrero(c, 540, 850, t > GRAN - 0.2 ? "BIGGER" : "3. two screens", t > GRAN - 0.2 ? 150 : 112, { fondo: t > GRAN - 0.2 ? "#3fae68" : "#ffd23f", color: t > GRAN - 0.2 ? "#fff" : undefined, k: entra(t, t > GRAN - 0.2 ? GRAN - 0.2 : DOS - 0.1), ang: 0.03 });
  });
}
