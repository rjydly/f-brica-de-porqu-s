// «But here's your advantage. It can't run.» El T. rex intenta correr; las patas le tiemblan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, trex, carrer, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "but@8", AVAN = f.en("advantage"), NO2 = f.en("can't"), CORRE = f.en("run");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CORRE, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NO2 - 0.15; carrer(c, t); sombra(c, 500, 2090, 340); trex(c, 410, 2080, 1.05, t, { tremola: n, ulls: n ? "normal" : "enfado", boca: n ? 0.3 : 0, ang: n ? 0.05 * Math.sin(t * 9) : 0.1, brac: n ? 0.4 * Math.abs(Math.sin(t * 9)) : 0 }); if (n) for (let i = 0; i < 5; i++) { const q = (t * 1.3 + i / 5) % 1; c.fillStyle = "rgba(110,190,255," + (1 - q) + ")"; p.circulo(c, 620 + (i % 2 ? 1 : -1) * (120 + 90 * q), 1230 - 60 * q + 200 * q * q, 17); c.fill(); } else polvo(c, 300, 2080, 220, (t * 1.6) % 1); letrero(c, 540, 850, n ? "it CAN'T RUN" : "your ADVANTAGE", n ? 142 : 114, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? NO2 - 0.1 : AVAN - 0.25), ang: -0.03 });
  });
}
