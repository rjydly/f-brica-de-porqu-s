// «Because the Earth weighs over ten trillion times more than all of us. It didn't even notice.» La balanza: la Tierra abajo, la humanidad por los aires.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, terra, letrero, NORA, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(5);
export const empieza = "because@5", PESA = f.en("weighs"), BILIO = f.en("trillion"), NOSALTRES = f.en("us"), NOTA = f.en("notice");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#38327f", "#332d76", 2080, "#2a2566"); const u = p.rebota(p.rango(t, PESA - 0.2, PESA + 0.2)), a = 0.2 * u + 0.012 * Math.sin(t * 4), n = t > NOTA - 0.6; e.objeto(c, (c) => { e.caja(c, 516, 1500, 48, 560, 12, "#8d95b3"); e.caja(c, 390, 2030, 300, 60, 20, "#8d95b3"); }); c.save(); c.translate(540, 1520); c.rotate(-a); e.objeto(c, (c) => e.caja(c, -430, -20, 860, 40, 16, "#c9cfe6")); c.restore(); const L = [540 - 400 * Math.cos(a), 1520 + 400 * Math.sin(a)], D = [540 + 400 * Math.cos(a), 1520 - 400 * Math.sin(a)]; e.objeto(c, (c) => e.bola(c, 540, 1520, 42, "#ffd23f")); terra(c, L[0] + 90, L[1] + 190, 205, t); c.save(); c.translate(D[0] - 60, D[1] - 14); [[LOLA, -90], [BRUNO, 0], [NORA, 90]].forEach(([Q, x], i) => gente(c, Q, { x, suelo: 0, alto: 230, pose: n ? "jarras" : "saluda", cara: n ? "duda" : t > PESA ? "susto" : "contento", t: t + i })); c.restore(); const i = n ? 2 : t > BILIO - 0.3 ? 1 : 0; letrero(c, 540, 850, ["the Earth: HEAVY", "10 TRILLION times", "didn't even NOTICE"][i], [104, 102, 92][i], { fondo: ["#fff", "#ffd23f", "#8fc3ff"][i], k: entra(t, [PESA - 0.15, BILIO - 0.3, NOTA - 0.5][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
