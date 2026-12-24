// «And out.» Fuera: Leo sale por la ventana al techo, y Nora detrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA, AGUA2, LEO, NORA, agua, coche, fila, lago, planchazo } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", SALTA = f.desde + 0.06, FUERA = f.en("out") + 0.14;
export function pinta(c, t) {
  const y = 1650 + 12 * Math.sin(t * 3), a = p.rango(t, SALTA, SALTA + 0.22), b = p.rango(t, FUERA, FUERA + 0.24);
  lago(c, t, { y: 960 }); agua(c, 990, t, { color: AGUA2, amp: 10 });
  const vuela = (u, x0, x1, y0, y1, alto) => [p.mezcla(x0, x1, u), p.mezcla(y0, y1, u) - alto * Math.sin(Math.PI * u)];
  coche(c, 520, y, 960, { ang: 0.06 * Math.sin(t * 3), ventana: 1 });
  if (a > 0) { const [X, Y] = vuela(a, 600, 400, y - 200, y - 400, 260); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: Y, alto: 380, quien: LEO, pose: "arriba", cara: "contento", giro: a < 1 ? -0.4 * Math.sin(Math.PI * a) : 0, t })); }
  if (b > 0) { const [X, Y] = vuela(b, 640, 640, y - 200, y - 400, 330); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: Y, alto: 500, quien: NORA, pose: "arriba", cara: "contento", mira: -1, giro: b < 1 ? 0.3 * Math.sin(Math.PI * b) : 0, t })); }
  planchazo(c, 620, 1550, 280, p.rango(t, SALTA, SALTA + 0.6));
  agua(c, 1570, t, { color: AGUA, amp: 22, opacidad: 0.85 });
  fila(c, [1, 1, 1, p.rango(t, FUERA, FUERA + 0.35)]);
}
