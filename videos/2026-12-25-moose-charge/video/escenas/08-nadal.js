// «A big one. Not a Christmas tree.» Iris, detrás de un abeto de Navidad enano: se la ve entera; el alce la mira, y una bola cae.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, arbol, copos, gente, nevado, sombra, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "a@8", GRANDE = f.en("big"), NADAL = f.en("christmas");
export function pinta(c, t) {
  const n = t > f.en("not") - 0.1, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1], [GRANDE, 1.05], [NADAL, 1.08], [f.hasta + 0.5, 1.16]])(t) }, () => {
    nevado(c, t); if (!n) { arbol(c, 540, 2020, 1.15, t, { cara: 1 }); texto(c, 540, 1810, "BIG", 190, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, GRANDE - 0.1, GRANDE + 0.1)) }); return; } sombra(c, 190, 2066, 300); alce(c, 190, 2060, 0.86, t, { cara: "duda", giraY: 0.3 }); sombra(c, 830, 2036, 150); gente(c, IRIS, { x: 830, suelo: 2030, alto: 800, pose: "agachado", cara: t > NADAL ? "susto" : "listo", mira: -0.6, giro: 0.03 * w, t }); arbol(c, 830, 2090, 0.92, t, { navidad: 1 }); copos(c, t, 26, 40);
  });
}
