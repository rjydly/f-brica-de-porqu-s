// «But you are in a rip current, a river running out to sea.» Desde arriba: en «rip» aparece el pasillo oscuro y se lo lleva mar adentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PASILLO, nadador, planta } from "../comun.js";
const f = voz.frase(4);
export const empieza = "but@4", RIO = f.en("rip"), CORRE = f.en("river");
export const donde = (t) => p.recorrido([[f.desde, 1240], [RIO, 1200], [f.hasta + 0.4, 930]])(t);
export function pinta(c, t) {
  const y = donde(t), z = p.entre(t, f.desde, RIO + 0.5, 1.9, 1.06, p.suaviza);
  p.pantalla(c, { x: PASILLO.x, y: p.mezcla(1230, 1010, p.suaviza(p.rango(t, f.desde, RIO + 0.5))), zoom: z }, () => {
    planta(c, t, { rio: p.suaviza(p.rango(t, RIO - 0.2, RIO + 0.35)), flechas: p.rango(t, RIO + 0.2, CORRE) });
    nadador(c, PASILLO.x, y, Math.PI + 0.06 * Math.sin(t * 3), t, { s: 0.82, ritmo: 1.2 });
  });
}
