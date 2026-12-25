// «Why does your brain save your worst moments for bedtime?» Iris, en la cama, casi dormida; el cerebro, con palomitas y mando, le da al play y ella abre los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRP, cama, cerebro, letrero, mando, nit, palomitas } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CEREBRO = f.en("brain"), PEOR = f.en("worst"), NOCHE = f.en("bedtime");
export function pinta(c, t) {
  const k = p.llega(p.rango(t, -0.3, 0.35)), g = t > PEOR - 0.1, b = p.latido(t, PEOR - 0.1, 0.14), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.12], [CEREBRO, 1.03], [PEOR, 1.06], [NOCHE, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nit(c, t); if (g) { c.fillStyle = `rgba(160,190,255,${0.16 + 0.05 * Math.sin(t * 11)})`; c.fillRect(-900, -900, 2900, 3700); } cama(c, IRP, t, { x: 360, s: 0.95, cara: g ? "susto" : "dormido", mira: g ? 0.8 : 0, y: 60 }); const x = p.mezcla(1400, 800, k), y = 1500 + 12 * w; palomitas(c, x - 200, y + 130, 0.72, t); cerebro(c, x, y, 176, t, { boca: "risa", cejas: g ? 0.6 : 0, mira: g ? -0.7 : 0.3 * w, brazos: [[-1.0, 0.75], [0.95, -0.95 + 0.12 * b]] }); mando(c, x + 168, y - 200 + 16 * b, 0.95, -0.3); if (g) { letrero(c, 420, 950, "PLAY", 124, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, PEOR - 0.1, PEOR + 0.1)), ang: -0.04 }); } else { c.fillStyle = "#fff"; } void NOCHE;
  });
}
