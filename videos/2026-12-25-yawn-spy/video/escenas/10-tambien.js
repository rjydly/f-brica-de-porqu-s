// «So yes. The dog was watching you too.» En el bus, el perro con gafas de sol lee el periódico del revés; se le escapa un bostezo y se tapa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bus, estallido, gente, perro, periodico } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", PERRO = f.en("dog"), TAMBIEN = f.en("too");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PERRO, PERRO + 0.35)) * (1 - p.rango(t, TAMBIEN - 0.05, TAMBIEN + 0.1)), w = Math.sin(t * 5), d = p.suaviza(p.rango(t, f.desde + 0.1, PERRO));
  p.pantalla(c, { x: p.mezcla(540, 600, d), y: 1190, zoom: p.recorrido([[f.desde, 1.02], [PERRO, 1.14], [f.hasta + 0.5, 1.28]])(t) }, () => {
    bus(c, t); gente(c, NORA, { x: 200, suelo: 2100, alto: 960, pose: "quieto", cara: t > PERRO ? "enfado" : "duda", mira: 1, giro: 0.04 * w, t }); e.objeto(c, (c) => e.caja(c, 460, 1540, 560, 600, 80, "#6b64a0")); perro(c, 740, 1510, 1.35, t, u, { gafas: 1, cola: 1.4 }); periodico(c, 740, p.mezcla(1580, 1860, d) - (t > TAMBIEN ? 250 * p.rebota(p.rango(t, TAMBIEN, TAMBIEN + 0.2)) : 0), 1.0, t, { agujeros: 0 });
  });
}
