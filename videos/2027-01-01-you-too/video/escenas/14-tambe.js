// «And he said, you too.» El camarero, en su cama, a las tres de la mañana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, CAMB, nitLlit, tres, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "and@14", DIU = f.en("said"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nitLlit(c, CAMB, t, { cara: t > TU - 0.1 ? "susto" : "preocupado", mira: 0.2 * Math.sin(t * 2), manta: "#a0405a" }); tres(c, 540, 1160, 1.0, t); if (t > TU - 0.1) letrero(c, 540, 850, "YOU TOO.", 172, { fondo: "#ff3b4e", color: "#fff", k: entra(t, TU - 0.05), ang: -0.03 }); else letrero(c, 540, 850, "and HE said...", 124, { fondo: "#fff", k: entra(t, f.desde + 0.1), ang: 0.03 });
  });
}
