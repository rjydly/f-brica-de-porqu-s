// «Okay. Makes sense. But then it got weird.» La fotocopiadora asiente; el fondo se tuerce, se le va un ojo y escupe papeles.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { copiadora, hoja, rayos, setenta, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "okay@7", PERO = f.en("but"), RARO = f.en("weird");
export function pinta(c, t) {
  const n = t > PERO - 0.05, k = p.rango(t, PERO, RARO), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: n ? p.mezcla(1130, 1230, k) : 1130, zoom: p.recorrido([[f.desde, 1.02], [PERO, 1.06], [RARO, 1.24], [f.hasta + 0.4, 1.34]])(t), gira: 0.09 * k * Math.sin(t * 3) }, () => {
    if (!n) setenta(c, t); else rayos(c, t * (1 + 3 * k), "#7a3fb0", "#8a4cc2", 1400); sombra(c, 540, 1906, 330); copiadora(c, 540, 1900 + (n ? 0 : 20 * Math.abs(Math.sin(t * 8))), 1.5, t, n ? { loco: k + 0.3, mira: 0 } : { boca: "feliz", miraY: 0.8 * Math.sin(t * 8) }); if (n) for (let i = 0; i < 7; i++) { const u = (t * 1.1 + i / 7) % 1, g = -2.7 + i * 0.36; c.save(); c.globalAlpha = Math.min(1, 2 * (1 - u)); hoja(c, 540 + 640 * u * Math.cos(g), 1130 + 520 * u * Math.sin(g) + 760 * u * u, 0.8, t * 6 + i * 2); c.restore(); }
  });
}
