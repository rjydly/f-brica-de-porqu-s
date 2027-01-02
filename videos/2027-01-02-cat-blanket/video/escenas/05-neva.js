// «Then, it snows.» Copos enormes caen sobre el gato y su manta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gatJau, neu, floc, pati, manta, rot } from "../comun.js";
const f = voz.frase(5);
export const empieza = "then@5", NEVA = f.en("snows");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pati(c, t, { y: 1960 }); manta(c, 540, 2070, 1.15, t); gatJau(c, 540, 2000, 1.45, t, { cierra: t > NEVA + 0.05 ? 0 : 1, miraY: -0.9, boca: "raya", cejas: -0.5 }); neu(c, t, { n: 110, v: 420, tam: 1.3 }); const q = p.azar("floc"); for (let i = 0; i < 9; i++) { const k = (t * 0.55 + q()) % 1; const X = q.entre(60, 1020), R = q.entre(50, 110), G = q.entre(-1, 1); c.save(); c.globalAlpha *= Math.min(1, k * 8); floc(c, X + 40 * Math.sin(t + i), 1000 + 1150 * k, R, t * G); c.restore(); } rot(c, t, [[NEVA - 0.1, "it SNOWS", "#8fdcff"]]);
  });
}
