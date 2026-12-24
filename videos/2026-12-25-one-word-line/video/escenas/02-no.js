// «Not please. Not sorry. Not free pizza.» Tres bocadillos que rebotan contra una cola que no se inmuta; con la pizza, casi: se giran todos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO, bocadillo, gente, prohibido, rayos, sombra, estallido } from "../comun.js";
const f = voz.frase(2);
export const empieza = "not@2", PLEASE = f.en("please"), SORRY = f.en("sorry"), PIZZA = f.en("pizza");
export function pinta(c, t) {
  const TT = [PLEASE, SORRY, PIZZA], n = t < SORRY - 0.3 ? 0 : t < PIZZA - 0.45 ? 1 : 2, T = TT[n], ini = n === 2 ? PIZZA - 0.4 : T - 0.12, k = p.rebota(p.rango(t, ini, ini + 0.18)), z = n === 2 && t > PIZZA, w = Math.sin(t * 7), v = n < 2 ? p.rango(t, T + 0.18, T + 0.42) : 0;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.08], [PIZZA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, ["#8f8be0", "#e08bb4", "#ffb347"][n], ["#9b97e6", "#e898be", "#ffbf62"][n]); for (let i = 0; i < 3; i++) { const x = 700 + i * 190, q = COLA[(i * 2 + 1) % 6]; sombra(c, x, 1900 - i * 60, 150); } for (let i = 2; i >= 0; i--) { const x = 660 + i * 170, q = COLA[(i * 2 + 1) % 6]; gente(c, q, { x, suelo: 1900 - i * 60 - (z ? 40 * Math.abs(Math.sin(t * 9 + i)) : 0), alto: 860 - i * 50, pose: z ? "arriba" : "jarras", cara: z ? "feliz" : "enfado", mira: z ? -1 : 1, giro: 0.03 * w, t: t + i }); } sombra(c, 230, 1976, 170); gente(c, TEO, { x: 230, suelo: 1970, alto: 940, pose: "quieto", cara: n === 2 ? "listo" : n ? "triste" : "contento", mira: 1, giro: 0.05 * w, t, manoD: [400, 1540 + 14 * w] }); bocadillo(c, p.mezcla(400, 470, v), 830 + 120 * v, ["please?", "sorry!", "free pizza?"][n], n === 2 ? 118 : 140, k * (1 - 0.15 * v), { ang: -0.04 + 0.3 * v }); if (n < 2) prohibido(c, 440, 860, 150, t > T + 0.25 ? p.rebota(p.rango(t, T + 0.25, T + 0.4)) : 0); else if (z) e.objeto(c, (c) => { c.save(); c.translate(430, 1290 + 16 * w); c.rotate(0.12 * w); e.pieza(c, (g) => p.poligonoRedondo(g, [[-120, -100], [120, -100], [0, 150]], 14), "#ffd23c"); e.caja(c, -136, -130, 272, 54, 26, "#d9904a"); for (const [X, Y] of [[-40, -40], [44, -30], [0, 40]]) e.bola(c, X, Y, 24, "#e0442f", { grosor: 6 }); c.restore(); });
  });
}
