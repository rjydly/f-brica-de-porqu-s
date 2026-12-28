// «Send this to the friend who waits for the train looking at a screen.» Teo camina mirando el móvil hacia la línea; Iris le tira de la mochila.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, movil, andana, pantalla, sombra, letrero, TEO, IRIS } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIC = f.en("friend"), TREN = f.en("train"), PANTALLA = f.en("screen");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TREN, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.rango(t, f.desde, TREN), n = t > TREN - 0.1, x = n ? 640 - 60 * p.rebota(p.rango(t, TREN - 0.1, TREN + 0.3)) : p.mezcla(430, 640, u); sombra(c, x, 1980, 170); e.objeto(c, (c) => e.caja(c, x - 190, 1530, 170, 260, 60, "#ff5c5c")); if (n) tira(c, [x - 180, 1610, x - 290, 1640], 18, "#ff5c5c"); gente(c, TEO, { x, suelo: 1974, alto: 940, pose: n ? "quieto" : "camina", cara: n ? "susto" : "contento", mira: 0.4, miraY: n ? 0 : 0.8, t, manoD: [x + 150, 1590] }); movil(c, x + 170, 1530, 0.3, t, { ang: 0.1, dentro: pantalla }); const X = p.mezcla(-150, x - 380, p.llega(p.rango(t, AMIC, TREN - 0.1))); sombra(c, X, 2056, 160); gente(c, IRIS, { x: X, suelo: 2050, alto: 920, pose: n ? "quieto" : "corre", cara: n ? "listo" : "susto", mira: 1, t, manoD: n ? [x - 280, 1645] : undefined }); letrero(c, 540, 850, n ? "look up!" : "this friend", 134, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? TREN : AMIC - 0.1), ang: -0.03 });
  });
}
