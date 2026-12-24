// «There are three lines. You pick one.» Caen los números 1, 2 y 3; Nora corre a una, a otra... y se tira a la de en medio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, caja, carro, estallido, estantes, polvo, sombra, suelo } from "../comun.js";
const f = voz.frase(3);
export const empieza = "there@3", CAEN = [f.en("are"), f.en("three"), f.en("lines")], DUDA = f.en("you"), ELIGE = f.en("one");
export function pinta(c, t) {
  const X = [180, 540, 900], x = p.recorrido([[f.desde, 540], [CAEN[1], 540], [CAEN[1] + 0.35, 230], [DUDA - 0.15, 260], [DUDA + 0.12, 850], [ELIGE - 0.18, 820], [ELIGE + 0.06, 540]])(t), vel = p.recorrido([[CAEN[1], 0], [CAEN[1] + 0.05, -1], [CAEN[1] + 0.3, -1], [CAEN[1] + 0.36, 0], [DUDA - 0.2, 0], [DUDA - 0.14, 1], [DUDA + 0.1, 1], [DUDA + 0.14, 0], [ELIGE - 0.2, 0], [ELIGE - 0.16, -1], [ELIGE + 0.04, -1], [ELIGE + 0.08, 0]])(t);
  p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, ELIGE, f.hasta + 0.3, 1, 1.14, p.suaviza) }, () => {
    estantes(c, { y1: 1300 }); suelo(c, 1300);
    X.forEach((q, i) => { const u = p.parte(p.rango(t, CAEN[i] - 0.18, CAEN[i])), k = p.latido(t, CAEN[i] + 0.06, 0.2); if (u > 0) { c.save(); c.translate(q - 40, 1350 - 1100 * (1 - u)); c.scale(1 + 0.08 * k, 1 - 0.12 * k); caja(c, 0, 0, 0.92, i + 1, { t: t * 3 }); c.restore(); polvo(c, q, 1350, 150, p.rango(t, CAEN[i], CAEN[i] + 0.5)); polvo(c, q, 1350, 150, p.rango(t, CAEN[i], CAEN[i] + 0.5), { dir: -1 }); } });
    const salto = p.latido(t, ELIGE + 0.16, 0.32); sombra(c, x, 1756, 160); if (vel) polvo(c, x - vel * 120, 1750, 160, (t * 3) % 1, { dir: -vel });
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1750 - 110 * salto, alto: 800, quien: NORA, pose: Math.abs(vel) > 0.3 ? "corre" : t > ELIGE ? "arriba" : "cabeza", cara: t > ELIGE ? "contento" : "duda", mira: vel || Math.sin(t * 9), giro: 0.14 * vel, t, ritmo: 1.5 })); estallido(c, 540, 700, 260, p.rango(t, ELIGE + 0.04, ELIGE + 0.3), "#fff6b8");
  });
}
