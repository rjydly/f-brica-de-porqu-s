// «So sit back. Bar down. No swinging.» Se sientan atrás y bajan la barra: quietos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, serra, cable, cadira, germans, letrero, flecha } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", SEU = f.en("back"), BARRA = f.en("Bar"), QUIETS = f.en("swinging");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 0, y: 2010 }); cable(c, 540, 1010); const b = p.rebota(p.rango(t, BARRA - 0.1, BARRA + 0.2)), a = t > QUIETS - 0.3 ? 0.05 * (1 - p.rango(t, QUIETS - 0.3, QUIETS + 0.2)) : 0.05; cadira(c, 540, 1010, 1, t, { barra: p.mezcla(0.05, 1, b), ang: a * Math.sin(t * 2.6) }, (c) => germans(c, t, { g: { cara: "listo", mira: 0.3 }, k: { cara: b > 0.5 ? "contento" : "susto", mira: -0.5 } })); if (t > SEU - 0.1 && t < BARRA - 0.15) for (const q of [-1, 1]) flecha(c, 540 + q * 440, 1540 + 14 * Math.sin(t * 9), 130, 1.571, "#8fe05c", { ancho: 76 }); const i = t > QUIETS - 0.4 ? 2 : t > BARRA - 0.15 ? 1 : 0; letrero(c, 540, 850, ["sit BACK", "BAR DOWN", "don't SWING"][i], [170, 166, 142][i], { fondo: ["#8fe05c", "#ffd23f", "#fff"][i], k: entra(t, [SEU - 0.2, BARRA - 0.1, QUIETS - 0.35][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
