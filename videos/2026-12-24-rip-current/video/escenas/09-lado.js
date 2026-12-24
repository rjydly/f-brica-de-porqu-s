// «And it is narrow. So stop fighting. Turn sideways, and swim along the beach.» Desde arriba: los bordes amarillos, muy juntos, y Teo que se gira de lado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PASILLO, camino, nadador, planta } from "../comun.js";
const f11 = voz.frase(11), f12 = voz.frase(12);
export const empieza = "and@11", BORDE = f11.en("narrow"), PARA = f12.en("stop"), GIRA = f12.en("sideways"), VA = f12.en("swim");
export const FIN = [PASILLO.x + 105, 985];
export const CAMARA = { x: 600, y: 1030, zoom: 1.18 };
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f11.desde, f11.hasta + 0.3));
  p.pantalla(c, { x: p.mezcla(PASILLO.x, CAMARA.x, u), y: p.mezcla(1010, CAMARA.y, u), zoom: p.mezcla(1.02, CAMARA.zoom, u) }, () => {
    planta(c, t, { borde: p.llega(p.rango(t, BORDE - 0.1, BORDE + 0.45)) });
    const nada = t < PARA ? 1 : t < GIRA ? 0 : 1, ang = p.entre(t, GIRA - 0.1, GIRA + 0.45, Math.PI, Math.PI / 2, p.suaviza);
    const x = p.entre(t, VA, f12.hasta + 0.3, PASILLO.x - 40, FIN[0], p.suaviza), y = p.recorrido([[f11.desde, 1120], [PARA, 1050], [f12.hasta + 0.3, FIN[1]]])(t);
    camino(c, [[x + 120, y], [1010, y]], p.llega(p.rango(t, GIRA + 0.2, VA + 0.4)), "#21c063", { g: 28, punta: 60 });
    nadador(c, x, y, ang, t, { s: 0.82, nada });
  });
}
