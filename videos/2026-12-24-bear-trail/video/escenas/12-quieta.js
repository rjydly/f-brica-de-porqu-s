// «You still don’t run.» Primerísimo plano: el pelo hacia atrás, un ojo que tiembla, una gota de sudor... y la rodilla que quiere irse.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque } from "../comun.js";
const f = voz.frase(12);
export const empieza = "you@12", CORRE = f.en("run");
export function pinta(c, t) {
  const n = Math.sin(t * 46), S = 2560, x = 540 + 5 * n;
  p.pantalla(c, { x: 540, y: 1080, zoom: p.entre(t, f.desde - 0.4, f.hasta + 0.6, 1, 1.22) }, () => {
    bosque(c, t, { sendero: false }); const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x, suelo: S, alto: 1760, quien: NORA, pose: "quieto", cara: "dolor", giro: -0.04 + 0.01 * n, t }))); const [a, b] = r.cabeza, R = r.radio; for (const [i, q] of [[0, -0.62], [1, 0.7], [2, 0.3]]) { const u = ((t - f.desde) * 0.9 + i * 0.37) % 1; e.pieza(c, (g) => { const X = a + q * R, Y = b - R * 0.5 + R * 1.2 * u; g.beginPath(); g.moveTo(X, Y - 44); g.quadraticCurveTo(X + 36, Y + 10, X, Y + 32); g.quadraticCurveTo(X - 36, Y + 10, X, Y - 44); g.closePath(); }, "#4cc9f0", { grosor: 7 }); }
  });
}
