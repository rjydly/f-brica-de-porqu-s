// «At night, turn on the inside light while the engine runs.» Cae la noche en un segundo; clic: el coche es una lamparita amarilla en medio de la nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { coche, dentro, humo, nieve, paramo } from "../comun.js";
const f = voz.frase(12);
export const empieza = "at@12", LUZ = f.en("light"), MOTOR = f.en("engine");
export function pinta(c, t) {
  const on = t > LUZ - 0.1, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.2], [LUZ, 1.1], [f.hasta + 0.4, 0.96]])(t) }, () => {
    paramo(c, t, { noche: 1 }); c.fillStyle = "#fff"; for (let i = 0; i < 22; i++) { p.circulo(c, ((i * 317) % 1400) - 150, 560 + ((i * 193) % 560), 4 + 3 * Math.sin(t * 4 + i)); c.fill(); } if (on) { c.save(); c.globalAlpha = 0.24 + 0.04 * w; c.fillStyle = "#ffe98a"; for (const r of [820, 600, 420]) { p.circulo(c, 540, 1500, r * p.llega(p.rango(t, LUZ - 0.1, LUZ + 0.25))); c.fill(); } c.restore(); } if (t > MOTOR - 0.1) humo(c, 60, 1800, t, { col: "#b9c4ee" }); coche(c, 540, 1890, 0.96, t, { luz: on ? 1 : 0, dentro: on ? dentro("contento", { mira: 0.7 * w, giro: 0.06 * w, t }) : (c) => { c.fillStyle = "#2b3560"; c.fillRect(-400, -700, 800, 700); const k = Math.sin(t * 3) > 0.95 ? 0.1 : 1; for (const q of [-40, 50]) { c.fillStyle = "#fff"; p.ovalo(c, q, -360, 32, 32 * k); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, q + 10 * w, -360, 13 * k); c.fill(); } }, trapo: 1, vibra: t > MOTOR ? 1 : 0, nieva: 0.5 }); nieve(c, t, { n: 40, viento: 0.35 });
  });
}
