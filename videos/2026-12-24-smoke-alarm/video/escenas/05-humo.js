// «But the flames aren’t the worst part. The smoke is.» La llama, ofendida, se cruza de brazos; detrás crece una nube negra que la tapa y la aparta con un dedo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { humo, llama, rayos, tiembla, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "but@5", PEOR = f.en("worst"), HUMO = f.en("smoke");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PEOR, HUMO + 0.05)), [a, b] = tiembla(t, HUMO, 0.4, 24), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + a, y: 1110 + b, zoom: p.recorrido([[f.desde, 1.2], [PEOR, 1.1], [HUMO, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    rayos(c, t, "#8a3a3a", "#994545"); c.save(); c.globalAlpha = u * 0.55; c.fillStyle = "#1c1b2b"; c.fillRect(-900, -900, 2900, 3700); c.restore(); humo(c, 540, p.mezcla(2300, 1050, u), 1.75, t, { boca: "risa", cejas: 1, mira: 0, miraY: 0.6 }); llama(c, p.mezcla(540, 330, u) + 8 * w, 1900, p.mezcla(1.1, 0.7, u), t, { boca: u > 0.3 ? "grito" : "mal", cejas: u > 0.3 ? -1 : 0.8, mira: u > 0.3 ? 0.5 : -0.8 });
  });
}
