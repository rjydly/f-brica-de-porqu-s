// «Get up. Wake everybody. Your dad. Your brother. The dog.» Teo se levanta y despierta uno a uno: padre, hermano y perro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, gos, salo, sofaL, sombra, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "get@9", DALT = f.en("up"), TOTS = f.en("everybody"), PARE2 = f.en("dad"), GERMA = f.en("brother"), GOS = f.en("dog");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PARE2, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    salo(c, t); sofaL(c); const s = (T) => t > T - 0.15; const pr = s(PARE2), ge = s(GERMA), go = s(GOS); const z = (T) => 14 * Math.sin(t * 34) * (1 - p.rango(t, T, T + 0.45)) * (t > T - 0.15 ? 1 : 0); gente(c, PARE, { x: 640 + z(PARE2), suelo: 2170, alto: 860, pose: "quieto", cara: pr ? "susto" : "dormido", mira: -0.8, giro: pr ? 0 : 0.12, t }); gente(c, PETIT, { x: 880 + z(GERMA), suelo: 2140, alto: 680, pose: ge ? "arriba" : "quieto", cara: ge ? "susto" : "dormido", giro: ge ? 0 : -0.12, t: t + 1 }); const a = p.llega(p.rango(t, DALT - 0.2, DALT + 0.1)); sombra(c, 300, 2116, 170); gente(c, JO, { x: 300, suelo: 2110 + 60 * (1 - a), alto: 960, pose: "quieto", cara: "grito", mira: 0.8, habla: true, giro: 0.04 * Math.sin(t * 12), t, manoD: [510 + z(PARE2) + z(GERMA), 1650] }); if (go) { const q = p.rango(t, GOS - 0.2, GOS + 0.2); gos(c, 770, 2150 - 130 * 4 * q * (1 - q), 0.62, t, { mira: -1 }); } const i = go ? 4 : ge ? 3 : pr ? 2 : s(TOTS) ? 1 : 0; letrero(c, 540, 850, ["GET UP", "WAKE everybody", "DAD!", "BROTHER!", "the DOG!"][i], [180, 110, 190, 148, 156][i], { fondo: i > 1 ? "#ffd23f" : i ? "#fff" : "#8fe05c", k: entra(t, [DALT - 0.15, TOTS - 0.1, PARE2 - 0.1, GERMA - 0.1, GOS - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
