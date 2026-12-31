// «It's late. It's freezing outside. And everybody feels a little sick. So you think, it's the flu.» Noche de nieve en la ventana; Teo con pañuelo piensa que es gripe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, neu, finestra, salo, gas, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", FRED = f.en("freezing"), MAL = f.en("sick"), GRIP = f.en("flu");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MAL, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("and") - 0.05) { c.fillStyle = "#c98f6a"; c.fillRect(-900, -900, 2900, 3800); finestra(c, 150, 1000, 780, 940, t); neu(c, t, 0); e.objeto(c, (c) => { e.caja(c, 830, 1120, 90, 560, 44, "#fff"); }); c.fillStyle = "#4c8dff"; c.fillRect(862, 1560 - 60 * Math.sin(t), 26, 60 + 60 * Math.sin(t)); p.circulo(c, 875, 1620, 40); c.fill(); letrero(c, 540, 850, "FREEZING", 156, { fondo: "#8fc3ff", k: entra(t, FRED - 0.15), ang: 0.03 }); return; } salo(c, t); const n = t > GRIP - 0.4; [[PARE, 210, 900], [PETIT, 500, 700]].forEach(([Q, x, H], i) => { sombra(c, x, 2106, 140); gente(c, Q, { x, suelo: 2100, alto: H, pose: i ? "cuello" : "cabeza", cara: "triste", giro: 0.03 * Math.sin(t * 2 + i), t: t + i }); }); sombra(c, 810, 2106, 170); const q = gente(c, JO, { x: 810, suelo: 2100, alto: 900, pose: n ? "piensa" : "cabeza", cara: n ? "duda" : "dolor", mira: -0.5, t }); gas(c, t, 0.12); letrero(c, 540, 850, n ? "just the FLU?" : "everybody SICK", n ? 128 : 112, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? GRIP - 0.2 : MAL - 0.3), ang: -0.03 });
  });
}
