// «Out. All of you. In pajamas. In the snow.» Los tres y el perro salen por la puerta a la nieve, en pijama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, gos, neu, carrer, sombra, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "out@11", FORA = f.en("Out"), TOTS = f.en("All"), PIJAMA = f.en("pajamas"), NEU = f.en("snow");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [TOTS, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const u = p.rango(t, f.desde - 0.2, PIJAMA + 0.3), P = [[JO, 0.0, 900, 470], [PETIT, 0.12, 640, 690], [PARE, 0.24, 920, 880]]; P.forEach(([Q, d, H, xf], i) => { const v = p.suaviza(p.rango(u, d, d + 0.66)), x = p.mezcla(790, xf, v), k = p.mezcla(0.55, 1, v), b = v < 1 ? 14 * Math.abs(Math.sin(t * 11 + i)) : 0; if (v <= 0) return; sombra(c, x, p.mezcla(1950, 2110, v), 140 * k); gente(c, Q, { x, suelo: p.mezcla(1945, 2104, v) - b, alto: H * k, pose: v < 1 ? "corre" : "tiembla", cara: v < 1 ? "susto" : "ahogo", mira: v < 1 ? -0.8 : 0, t: t + i }); }); const v = p.suaviza(p.rango(u, 0.05, 0.7)); gos(c, p.mezcla(790, 190, v), p.mezcla(1950, 2130, v), p.mezcla(0.35, 0.6, v), t, { mira: -1, corre: v < 1 ? 1 : 0 }); neu(c, t); const i = t > NEU - 0.3 ? 3 : t > PIJAMA - 0.2 ? 2 : t > TOTS - 0.1 ? 1 : 0; letrero(c, 540, 850, ["OUT!", "ALL of you", "in PAJAMAS", "in the SNOW"][i], [210, 150, 140, 130][i], { fondo: ["#8fe05c", "#fff", "#ffd23f", "#8fc3ff"][i], k: entra(t, [FORA, TOTS - 0.05, PIJAMA - 0.1, NEU - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
