// «He just shows up.» Como un topo: asoma por la izquierda, por la derecha y, en «up», gigante desde abajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, barraDelante, confeti, interiorClub } from "../comun.js";
const f = voz.frase(12);
export const empieza = "he@12", SALE = [f.desde + 0.02, f.en("shows") - 0.02, f.en("up")];
export function pinta(c, t) {
  const n = SALE.filter((T) => t >= T).length;
  interiorClub(c, t, { barra: true });
  const asoma = (T, a) => p.rebota(p.rango(t, T, T + 0.14)) * (1 - p.rango(t, a - 0.06, a));
  const i = asoma(SALE[0], SALE[1]), d = asoma(SALE[1], SALE[2]), g = p.rebota(p.rango(t, SALE[2], SALE[2] + 0.24));
  c.save(); c.beginPath(); c.rect(-100, -100, 1300, 1480); c.clip();
  if (i > 0) e.objeto(c, (c) => p.persona(c, e, { x: 190, suelo: 2360 - 620 * i, alto: 960, quien: TEO, pose: "saluda", cara: "contento", mira: 1, t }));
  if (d > 0) e.objeto(c, (c) => p.persona(c, e, { x: 890, suelo: 2360 - 620 * d, alto: 960, quien: TEO, pose: "arriba", cara: "contento", mira: -1, t }));
  c.restore();
  barraDelante(c, 1330, -60, 1140);
  if (g < 0.98) e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 2020, alto: 1000, quien: NORA, pose: "quieto", cara: n === 1 ? "susto" : "duda", mira: n === 1 ? -1 : 1, t }));
  if (g > 0) { confeti(c, 540, 1250, t, SALE[2], { n: 50, fuerza: 1200 }); e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 3500 - 1380 * g, alto: 1500, quien: TEO, pose: "arriba", cara: "contento", giro: 0.05 * Math.sin(t * 8), t })); }
}
