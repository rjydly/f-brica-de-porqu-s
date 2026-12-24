// «Why does everyone stare at the stain on your shirt?» Bruno entra andando con la mancha, que saluda; alrededor, ojos gigantes que lo siguen.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, estallido, manchado, oficina, ojazo, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MIRA = f.en("stare"), MANCHA = f.en("stain");
const O = [[150, 760, 105, "#4c8dff"], [410, 690, 78, "#3fae62"], [700, 700, 92, "#a8703c"], [950, 780, 100, "#a06bff"], [110, 1060, 82, "#a8703c"], [980, 1090, 92, "#4c8dff"], [140, 1370, 102, "#3fae62"], [960, 1410, 80, "#a8703c"], [120, 1690, 84, "#a06bff"], [970, 1720, 104, "#3fae62"]];
export function pinta(c, t) {
  const w = Math.sin(t * 7), z = p.rango(t, MANCHA - 0.2, f.hasta), x = 540 + 30 * Math.sin(t * 2.2);
  p.pantalla(c, { x: 540, y: p.mezcla(1110, 1260, z), zoom: p.recorrido([[0, 1.1], [MIRA, 1], [MANCHA, 1.06], [f.hasta + 0.4, 1.34]])(t) }, () => {
    oficina(c, t); O.forEach(([X, Y, r, col], i) => { const T = -0.3 + i * 0.09, k = p.rebota(p.rango(t, T, T + 0.22)); if (t > T) ojazo(c, X, Y + 9 * Math.sin(t * 3 + i), r * k, x, 1500, t, { iris: col, fase: i * 0.37 }); }); sombra(c, x, 1956, 190); manchado(c, BRUNO, { x, suelo: 1950, alto: 1060, pose: "camina", ritmo: 0.8, cara: t > MIRA ? "susto" : "preocupado", mira: Math.sin(t * 4), giro: 0.03 * w, t }, { saluda: 1, boca: "risa", mira: 0.6 * w, s: 0.6 }); estallido(c, x, 1530, 380, p.rango(t, MANCHA, MANCHA + 0.2), "#fff");
  });
}
