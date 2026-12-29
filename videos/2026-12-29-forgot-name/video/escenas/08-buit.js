// «And names have a second problem. They don't mean anything.» La etiqueta, vacía, se encoge de hombros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, fondo, entra, etiqueta, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", SEGON = f.en("second"), SIGNIFIQUEN = f.en("mean"), RES = f.en("anything");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fc3ff", "#84baf8", 1980, "#6aa2e8"); const n = t > f.en("they") - 0.1, up = n ? 40 * Math.max(0, Math.sin((t - SIGNIFIQUEN) * 5)) : 0, y = 1560 + 8 * w - up * 0.3; sombra(c, 540, 2060, 260); for (const q of [-1, 1]) { tira(c, [540 + q * 110, y + 220, 540 + q * 110, 2040], 34, "#1f1b3d"); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 540 + q * 130, 2046, 70, 32), "#ff8a1f")); const A = [540 + q * 370, y + 30 - up]; tira(c, [540 + q * 300, y + 40, 540 + q * 390, y + 130 - up * 0.5, 540 + q * 430, y - 30 - up * 2], 30, "#1f1b3d"); e.objeto(c, (c) => e.bola(c, 540 + q * 430, y - 40 - up * 2, 42, "#fff")); } etiqueta(c, 540, y, 1.45, n ? "" : "NAME", { mida: 120 }); if (n) ojos(c, 540, y + 14, 1.05, t, { mira: Math.sin(t * 2.5), boca: "raya" }); letrero(c, 540, 850, n ? "it means NOTHING" : "problem #2", n ? 100 : 140, { fondo: n ? "#ff9ec2" : "#fff", k: entra(t, n ? SIGNIFIQUEN - 0.15 : SEGON - 0.1), ang: 0.03 });
  });
}
