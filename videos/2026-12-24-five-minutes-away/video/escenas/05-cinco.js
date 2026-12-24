// «Message two. Five minutes. It was also five minutes twenty minutes ago.» Los «5 min» caen uno encima de otro sobre Lola; el reloj corre, la vela se acaba y la cena se enfría.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, comedor, mensaje, mesa, reloj, tiembla } from "../comun.js";
const f = voz.frase(5), g = voz.frase(6);
export const empieza = "message@5", CAEN = [f.en("five"), g.en("also"), g.en("five"), g.en("twenty"), g.en("ago")];
const HORAS = ["8:00", "8:05", "8:10", "8:15", "8:20"];
export function pinta(c, t) {
  const n = CAEN.filter((T) => t >= T).length, [dx, dy] = tiembla(t, CAEN[Math.max(0, n - 1)], 0.24, 14), pasa = p.recorrido([[CAEN[0], 0], [g.desde, 0.02], [CAEN[4], 1]])(t), golpe = n ? p.latido(t, CAEN[n - 1] + 0.05, 0.22) : 0;
  p.pantalla(c, { x: 540 + dx, y: 1010 + dy, zoom: p.entre(t, f.desde, g.hasta, 1.08, 1, p.suaviza) }, () => {
    comedor(c, t); reloj(c, 900, 900, 110, 20 + pasa * 0.334 + 0.5 * 0, { ang: 0.12 * golpe * Math.sin(t * 60) });
    // la torre de globos la va hundiendo en la silla
    const baja = 34 * n + 26 * golpe, top = 760 + baja; e.objeto(c, (c) => { c.save(); c.translate(420, 1850); c.scale(1 + 0.012 * n + 0.05 * golpe, 1 - 0.025 * n - 0.05 * golpe); p.persona(c, e, { x: 0, suelo: baja * 0.6, alto: 860, quien: LOLA, pose: n > 2 ? "cabeza" : "quieto", cara: ["feliz", "feliz", "duda", "enfado", "dolor", "ahogo"][n], mira: 0.3, miraY: n > 1 ? -0.8 : 0.4, sudor: n > 2, t }); c.restore(); });
    for (let i = 0; i < n; i++) { const u = p.parte(p.rango(t, CAEN[i] - 0.12, CAEN[i])), Y = 962 + baja - i * 122; bocadillo(c, 420 + (i % 2 ? 26 : -22) + 8 * Math.sin(t * 6 + i) * (n - i > 0 ? 1 : 0), p.mezcla(-200, Y, u), "5 min", 58, { k: 1, ang: (i % 2 ? 0.06 : -0.06), hora: HORAS[i] }); }
    mesa(c, t, { y: 1570, humo: 1 - pasa, vela: 1 - pasa * 0.95 });
  });
  mensaje(c, 2, p.rebota(p.rango(t, f.desde, f.desde + 0.25)) * (1 - p.rango(t, CAEN[0] + 0.35, CAEN[0] + 0.5)), { y: 610 });
}
