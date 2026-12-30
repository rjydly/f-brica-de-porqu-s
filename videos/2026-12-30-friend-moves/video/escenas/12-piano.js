// «And there was one more thing in the truck. Way in the back. A piano.» Al fondo del camión, en la oscuridad, aparece un piano.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, carrer, camio, piano, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", UNA = f.en("thing"), FONS = f.en("Way"), PIANO = f.en("piano");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PIANO, 1.12], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const k = p.rango(t, PIANO - 0.25, PIANO), s = p.mezcla(0.45, 0.92, p.llega(k)); camio(c, 540, 2120, 1.35, (c) => { c.fillStyle = "rgba(20,12,34," + (0.75 - 0.6 * k) + ")"; if (t > FONS - 0.2) piano(c, 0, p.mezcla(-240, -150, k), s, 0.012 * Math.sin(t * 5)); c.fillRect(-296, -776, 592, 642); if (k <= 0 && t > FONS - 0.2) for (const q of [-1, 1]) { c.fillStyle = "#fff"; p.circulo(c, q * 44, -360, 20 * (((t * 0.9) % 1) < 0.1 ? 0.15 : 1)); c.fill(); } }); const i = t > PIANO - 0.2 ? 2 : t > FONS - 0.1 ? 1 : 0; if (i < 2) letrero(c, 540, 850, ["1 more thing", "way in the BACK"][i], [130, 108][i], { k: entra(t, [UNA - 0.3, FONS][i]), ang: i % 2 ? 0.03 : -0.03 }); else letrero(c, 540, 850, "a PIANO", 176, { fondo: "#ff3b4e", color: "#fff", k: entra(t, PIANO - 0.1), ang: -0.03 });
  });
}
