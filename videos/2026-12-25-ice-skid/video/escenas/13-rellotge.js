// «The tree isn’t going anywhere. You can be late. It can’t.» El árbol mira su reloj, con flores en la mano; el coche pasa de largo saludando; al árbol se le cae una hoja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { arbol, coche, hielera, letrero, nieva, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "the@13", NADA = f.en("anywhere"), TARDE = f.en("late"), NO = f.en("can't");
export function pinta(c, t) {
  const w = Math.sin(t * 5), g = t > TARDE - 0.4, x = p.recorrido([[f.en("you"), -420], [f.hasta + 0.4, 1500]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [NADA, 1], [NO, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    hielera(c, t); arbol(c, 560, 1960, 1.06, t, { boca: t > NO - 0.2 ? "mal" : "raya", cejas: -0.7, mira: g ? p.rango(x, 100, 1000) * 2 - 1 : -0.7, manoI: [-270, -470 + 6 * w], manoD: [290, -380 + 14 * w] }); const [a, b] = [560 - 270 * 1.06, 1960 - 500 * 1.06]; e.objeto(c, (c) => { e.caja(c, a - 20, b + 40, 90, 30, 8, "#2b2a45"); e.bola(c, a + 24, b + 54, 50, "#fff"); tira(c, [a + 24, b + 54, a + 24 + 28 * Math.sin(t * 3), b + 54 - 28 * Math.cos(t * 3)], 8, "#e8334f"); const [m, n] = [560 + 290 * 1.06, 1960 - 430 * 1.06 + 14 * w]; for (let i = -1; i < 2; i++) { tira(c, [m, n + 60, m + i * 50, n - 40], 10, "#4fae5c"); e.bola(c, m + i * 54, n - 56, 34, ["#ff5c8a", "#ffd23f", "#c08aff"][i + 1]); } }); if (t > f.en("you") - 0.05) coche(c, x, 2110, 0.72, t, { gira: t * 9, boca: "risa", mira: -0.3, bota: 6 }); const q = p.rango(t, NO - 0.1, NO + 1.1); if (q > 0) { c.save(); c.translate(760 + 70 * Math.sin(q * 9), 1430 + 520 * q); c.rotate(Math.sin(q * 9)); e.objeto(c, (c) => e.pieza(c, (h) => p.ovalo(h, 0, 0, 40, 22), "#5cae7c")); c.restore(); } nieva(c, t); letrero(c, 540, 870, t > NO - 0.2 ? "...ok" : g ? "late? fine!" : "waiting...", 122, { fondo: g && t < NO - 0.2 ? "#8fe05c" : "#fff", k: p.rebota(p.rango(t, t > NO - 0.2 ? NO - 0.2 : g ? TARDE - 0.3 : NADA - 0.3, (t > NO - 0.2 ? NO - 0.2 : g ? TARDE - 0.3 : NADA - 0.3) + 0.2)), ang: -0.03 });
  });
}
