// «If you see that, walk away. If he charges, run, and get behind a tree.» Iris se aleja de puntillas; el alce carga; ella derrapa detrás de un árbol que sonríe; el alce se queda bizco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, arbol, copos, gente, nevado, polvo, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "if@7", ANDA = f.en("away"), CARGA = f.en("charges"), ARBOL = f.en("tree");
export function pinta(c, t) {
  const n = t > f.en("if", 2) - 0.1, u = p.rango(t, CARGA - 0.2, ARBOL - 0.15), go = n && u < 1, x = n ? p.mezcla(560, 890, p.suaviza(u)) : p.mezcla(520, 700, p.rango(t, f.desde, f.en("if", 2))), v = go ? 1 : 0, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.08], [ANDA, 1.02], [CARGA, 1], [ARBOL, 1.06], [f.hasta + 0.4, 1.02]])(t) }, () => {
    nevado(c, t, { corre: 0 }); const ax = n ? p.mezcla(100, 230, u) : 60; if (n) { gente(c, IRIS, { x, suelo: 1960, alto: 700, pose: go ? "corre" : "quieto", ritmo: 1.6, cara: go ? "grito" : "listo", mira: go ? 1 : -0.9, giro: go ? 0 : 0.03 * w, t }); arbol(c, p.mezcla(1300, 780, p.rango(t, CARGA - 0.2, CARGA + 0.2)), 2000, 0.86, t, { cara: 1 }); } sombra(c, ax, 2046, 300); alce(c, ax, 2040, 0.8, t, { corre: v, vapor: n, baja: go ? 0.4 : 0, eriza: n ? 0 : 1, orejas: 1, cara: n && !go ? "duda" : "enfado" }); if (go) polvo(c, ax - 280, 2030, 240, (t * 2.4) % 1, { dir: -1, color: "#fff" }); if (!n) { sombra(c, x + 160, 2056, 130); gente(c, IRIS, { x: x + 160, suelo: 2050, alto: 740, pose: "camina", ritmo: 0.5, cara: "preocupado", mira: 0.8, t }); } copos(c, t, 22, 60);
  });
}
