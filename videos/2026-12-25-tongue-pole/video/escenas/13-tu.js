// «So if somebody says, I dare you, say, you first.» Bruno reta; Teo, brazos en jarras, le invita a pasar; Bruno mira la farola y traga saliva; la farola se arregla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, TEU, bocadillo, calle, farola, gente, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", RETO = f.en("dare"), TU = f.en("first");
export function pinta(c, t) {
  const g = t > TU - 0.35, w = Math.sin(t * 5), T = f.en("i") - 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [RETO, 1], [TU, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    calle(c, t); sombra(c, 560, 2004, 140); farola(c, 560, 2000, 1.08, t, { boca: g ? "risa" : "raya", cejas: g ? 0.7 : 0, mira: g ? -0.8 : 0.6 * w, ang: g ? -0.05 : 0 }); sombra(c, 230, 2004, 160); gente(c, BRU, { x: 230, suelo: 2000, alto: 880, pose: g ? "cuello" : "senala", cara: g ? "susto" : "listo", mira: g ? 0.7 : 0.8, giro: g ? 0.02 * Math.sin(t * 30) : 0.03 * w, t }); sombra(c, 870, 2004, 160); gente(c, TEU, { x: 870, suelo: 2000, alto: 880, pose: "jarras", cara: g ? "listo" : "normal", mira: -0.8, giro: 0.04 * w, t }); if (g) bocadillo(c, 640, 880, "you first", 124, p.rebota(p.rango(t, TU - 0.35, TU - 0.15)), { ang: 0.03, lado: 1 }); else if (t > T) bocadillo(c, 440, 880, "I dare you", 112, p.rebota(p.rango(t, T, T + 0.2)), { ang: -0.03, lado: -1 });
  });
}
