// «When you pull, the sand packs around it, and grabs.» La bota tira hacia arriba; los granos se dan la mano y se cierran en corro, cada vez más apretados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bota, dentroDeArena, flecha, granito, tiembla } from "../comun.js";
import { CERCO } from "./05-pie.js";
const f = voz.frase(6);
export const empieza = "when@6", TIRA = f.en("pull"), JUNTA = f.en("packs"), AGARRA = f.en("grabs");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, TIRA, AGARRA)), g = p.latido(t, AGARRA + 0.06, 0.3), s = 40 * Math.abs(Math.sin(t * 8)) * p.rango(t, TIRA - 0.1, TIRA) * (1 - 0.7 * u), w = Math.sin(t * 30) * u, [a, b] = tiembla(t, AGARRA, 0.4, 26), m = p.mezcla(1, 0.7, u) - 0.05 * g;
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[f.desde, 1.1], [TIRA, 1.02], [AGARRA, 1.2], [f.hasta + 0.5, 1.28]])(t) }, () => {
    dentroDeArena(c, t); bota(c, 540 + 5 * w, 1230 - s, 1.05, t, { pierna: 1090 }); for (const q of [-1, 1]) flecha(c, 540 + q * 330, 900, 230, -Math.PI / 2, "#7dffb0", { ancho: 100, k: p.rango(t, TIRA - 0.05, TIRA + 0.15) * (1 - p.rango(t, JUNTA, JUNTA + 0.2)) }); e.objeto(c, (c) => CERCO.forEach(([x, y], i) => granito(c, 575 + (x - 570) * m + 4 * Math.sin(t * 24 + i) * u, 1260 + (y - 1250) * m, 78, t, i, { cara: "malo", manos: t > JUNTA ? 1 : 0, ang: Math.atan2(y - 1250, x - 570) + Math.PI / 2 - (Math.sin(Math.atan2(y - 1250, x - 570)) > 0 ? Math.PI : 0) * 1 })));
  });
}
