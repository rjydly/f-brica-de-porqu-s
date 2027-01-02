// «Number three. Go to a mirror. Look at your left eye. Now the right one. Left. Right.» Lola en el espejo; un círculo salta de un ojo al otro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, ullsM, bany, mirall, flecha, rot, LOLA } from "../comun.js";
const f = voz.frase(9);
export const empieza = "number@9", TRES = f.en("three"), MIR = f.en("mirror"), ESQ = f.en("left"), DRET = f.en("right"), E2 = f.en('left', 2), D2 = f.en('right', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ESQ - 0.2, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    bany(c, t); const m = t > D2 - 0.05 ? 1 : t > E2 - 0.05 ? -1 : t > DRET - 0.05 ? 1 : t > ESQ - 0.05 ? -1 : 0, a = p.llega(p.rango(t, f.desde, MIR)); let h; c.save(); c.translate(0, 480 * (1 - a) * (t < MIR ? 1 : 0)); mirall(c, 110, 1010, 860, 1100, (c) => { h = gente(c, LOLA, { x: 540, suelo: 2740, alto: 1540, pose: "quieto", cara: t > ESQ - 0.1 ? "normal" : "feliz", mira: 0, t }); if (m) ullsM(c, h, 0.8 * m); }); c.restore();
    if (m) { const s = h.radio / 190, T = [ESQ, DRET, E2, D2].filter((T) => t > T - 0.05).pop(), x = h.cabeza[0] + m * 76 * s, y = h.cabeza[1] + 8 * s; c.strokeStyle = "#ff3b4e"; c.lineWidth = 18; p.circulo(c, x, y, 96 * s * (1 + 0.5 * p.latido(t, T, 0.25))); c.stroke(); flecha(c, x, 1900, 180, -1.571, "#ffd23f", { ancho: 70, k: entra(t, T - 0.05) }); }
    rot(c, t, [[TRES - 0.2, "#3", "#ff3b4e", "#fff"], [MIR - 0.25, "find a MIRROR"], [ESQ - 0.05, "LEFT eye", "#ffd23f"], [DRET - 0.05, "RIGHT eye", "#8fdcff"], [E2 - 0.05, "LEFT", "#ffd23f"], [D2 - 0.05, "RIGHT", "#8fdcff"]]);
  });
}
