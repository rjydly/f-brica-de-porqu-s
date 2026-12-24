// «Not on. And not off either.» Un interruptor enorme con cara: arriba, ON tachado; abajo, OFF tachado; se queda bizco sin saber qué hacer.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { interruptor, prohibido, texto, tiembla } from "../comun.js";
const f = voz.frase(2);
export const empieza = "not@2", ON = f.en("on"), OFF = f.en("off");
export function pinta(c, t) {
  const abajo = t > OFF - 0.06, [dx, dy] = tiembla(t, abajo ? OFF + 0.06 : ON + 0.06, 0.3, 16), T = abajo ? OFF : ON, k = t > T + 0.12;
  p.pantalla(c, { x: 540 + dx, y: 1010 + dy, zoom: p.recorrido([[f.desde, 1.1], [ON, 1], [OFF - 0.1, 1.04], [OFF + 0.1, 1.12], [f.hasta + 0.3, 1.18]])(t) }, () => {
    e.fondo(c, { rayos: t * 8 }); c.save(); c.translate(560, 1090); c.rotate(0.05 * Math.sin(t * 9)); interruptor(c, 0, 0, 1.75, abajo ? 0 : 1, { cara: abajo ? "o" : "mal", t, mira: Math.sin(t * 13), miraY: abajo ? 0.6 : -0.6 }); c.restore();
    const s = abajo ? "OFF" : "ON", q = p.rebota(p.rango(t, T - 0.08, T + 0.1)); texto(c, abajo ? 800 : 240, abajo ? 1480 : 740, s, 160, { color: abajo ? "#ff5c5c" : "#7dffb0", contorno: "#1f1b3d", k: q, ang: abajo ? 0.1 : -0.1 }); if (k) prohibido(c, abajo ? 800 : 240, abajo ? 1480 : 740, 132, 1 + 0.8 * (1 - p.llega(p.rango(t, T + 0.12, T + 0.26)))); if (abajo) { texto(c, 240, 740, "ON", 160, { color: "#7dffb0", contorno: "#1f1b3d", ang: -0.1 }); prohibido(c, 240, 740, 132, 1); }
  });
}
