// «So you get off the tracks. And you run toward the train. At an angle.» Desde arriba: la flecha verde sale de la vía y va en diagonal, hacia el tren.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, dalt, trenD, cotxeD, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", FORA = f.en("off"), CAP = f.en("toward"), ANGLE = f.en("angle");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAP, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dalt(c, t); trenD(c, 640 + 200 * p.rango(t, f.desde, FIN)); cotxeD(c, 540, 1515, 0.02); const u = p.suaviza(p.rango(t, FORA - 0.25, CAP - 0.3)), v = p.rango(t, CAP - 0.3, FIN + 0.2), x = 640 + 110 * u + 190 * v, y = 1740 - 20 * u - 460 * v; if (t > CAP - 0.2) { const k = p.rango(t, CAP - 0.2, CAP + 0.25); c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; c.lineWidth = 62; const X2 = p.mezcla(700, 985, k), Y2 = p.mezcla(1700, 1210, k); c.beginPath(); c.moveTo(700, 1700); c.lineTo(X2, Y2); c.stroke(); c.strokeStyle = "#8fe05c"; c.lineWidth = 44; c.beginPath(); c.moveTo(700, 1700); c.lineTo(X2, Y2); c.stroke(); if (k >= 1) { c.save(); c.translate(985, 1210); c.rotate(-1.045); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[-20, -76], [110, 0], [-20, 76]], 12), "#8fe05c")); c.restore(); } } sombra(c, x, y + 6, 70); gente(c, TEO, { x, suelo: y, alto: 350, pose: "corre", cara: "listo", mira: 1, t }); gente(c, PETIT, { x: x - 90, suelo: y + 40, alto: 250, pose: "corre", cara: "susto", mira: 1, t: t + 0.3 }); const i = t > ANGLE - 0.25 ? 2 : t > CAP - 0.25 ? 1 : 0; letrero(c, 540, 850, ["OFF the tracks", "TOWARD the train", "at an ANGLE"][i], [120, 100, 130][i], { fondo: i ? "#8fe05c" : "#fff", k: entra(t, [FORA - 0.15, CAP - 0.15, ANGLE - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
