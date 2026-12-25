// «That’s the trap. If you’re asleep, you don’t feel it getting worse.» El gas la arropa, se frota las manos y se hace más grande; la alarma, que no hay, sería un hueco en la pared.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, gas, gente, letrero, sala, sofa } from "../comun.js";
const f = voz.frase(8);
export const empieza = "that's@8", TRAMPA = f.en("trap"), DORMIDA = f.en("asleep"), PEOR = f.en("worse");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, TRAMPA, PEOR + 0.2)), w = Math.sin(t * 14);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [TRAMPA, 1.04], [DORMIDA, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t); gas(c, 640, 1360 - 60 * u, 1.1 + 0.75 * u, t, { boca: "risa", cejas: 0.9, mira: -0.2, miraY: 0.6, brazos: [[-60 + 8 * w, 60], [60 + 8 * w, 60 - 8 * w]] }); sofa(c, 560, 2020, 2, "#6a78c8", t, 0); gente(c, LOL, { x: 560, suelo: 1830, alto: 760, pose: "tumbado", cara: "dormido", t }); e.objeto(c, (c) => e.caja(c, 520, 1700, 400, 170, 60, "#8fb4ff")); c.fillStyle = `rgba(20,20,60,${0.25 * u})`; c.fillRect(-900, -900, 2900, 3700); if (t > TRAMPA - 0.15) letrero(c, 540, 870, t > PEOR - 0.2 ? "more, more" : "sleep tight", 116, { fondo: "#c8ffeb", k: p.rebota(p.rango(t, t > PEOR - 0.2 ? PEOR - 0.2 : TRAMPA - 0.15, (t > PEOR - 0.2 ? PEOR - 0.2 : TRAMPA - 0.15) + 0.2)), ang: -0.03 });
  });
}
