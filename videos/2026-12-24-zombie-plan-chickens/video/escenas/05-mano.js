// «They are not scared.» Los tres zombis lo miran sin parpadear; uno aplaude con ganas... y se le cae la mano. Teo, debajo de la sábana, baja los brazos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { calle, sombra, zombi, estallido } from "../comun.js";
import { fantasma } from "./04-buu.js";
const f = voz.frase(5);
export const empieza = "they@5", NO = f.en("not"), CAE = f.en("scared");
export function pinta(c, t) {
  const u = p.rango(t, CAE, CAE + 0.4), a = t < CAE ? 60 * Math.abs(Math.sin(t * 14)) : 30, x = 620, Y = 1490;
  p.pantalla(c, { x: p.recorrido([[f.desde, 540], [CAE, 580], [f.hasta + 0.6, 610]])(t), y: 1180, zoom: p.recorrido([[f.desde, 1.2], [NO, 1.2], [f.hasta + 0.6, 1.3]])(t) }, () => {
    calle(c, t, { noche: 1 }); zombi(c, 1, { x: 910, suelo: 1790, alto: 780, t, dir: -1, cara: "normal", brazos: 0, mira: -1 }); zombi(c, 0, { x: 390, suelo: 1780, alto: 760, t, dir: -1, cara: "normal", brazos: 0, mira: -1 }); sombra(c, x, 1866, 170); zombi(c, 2, { x, suelo: 1860, alto: 880, t, cara: t > CAE + 0.15 ? "duda" : "contento", mira: 0, manoI: [x - 40 - a, Y], manoD: [x + 40 + a, Y], brazos: 0 });
    if (t < CAE) estallido(c, x, Y, 150, (t * 4.45) % 1, "#ffffff"); else e.objeto(c, (c) => { e.bola(c, x + 74, Y, 24, "#fff6df"); c.save(); c.translate(x + 150 + 60 * u, Y + 470 * u * u); c.rotate(u * 4); e.bola(c, 0, 0, 44, "#9fd67a"); for (let i = 0; i < 4; i++) e.caja(c, -40 + i * 21, -80, 20, 50, 10, "#9fd67a", { grosor: 6 }); c.restore(); }); fantasma(c, 130, 1990, 0.8, t, { sube: 1 - p.rango(t, NO - 0.1, NO + 0.3), triste: t > NO ? 1 : 0 });
  });
}
