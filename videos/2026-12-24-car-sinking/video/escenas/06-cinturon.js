// «Seatbelts. Off.» El cinturón de cerca: el pulgar, el clic, y sale disparado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aguaDentro, alVolante, cabina, cinturon, fila } from "../comun.js";
const f = voz.frase(8);
export const empieza = "seatbelts@8", CLIC = f.en("off");
export function pinta(c, t) {
  const u = 1 - p.llega(p.rango(t, CLIC + 0.04, CLIC + 0.3)), tira = Math.sin(t * 26) * (1 - p.rango(t, CLIC - 0.1, CLIC));
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 915], [CLIC - 0.1, 980], [CLIC + 0.3, 905]])(t), zoom: p.recorrido([[f.desde, 1.04], [CLIC - 0.1, 1.3], [CLIC + 0.25, 1.05]])(t) }, () => {
    cabina(c, t, { ladea: 0.03 * Math.sin(t * 2), fuera: 820 });
    e.objeto(c, (c) => { alVolante(c, t, { suelo: 2050 - 70 * p.latido(t, CLIC + 0.2, 0.35), pose: t > CLIC + 0.1 ? "arriba" : "quieto", cara: t < CLIC ? "enfado" : "contento", mira: -0.5, miraY: t < CLIC ? 1 : 0, giro: 0.05 * tira, ...(t < CLIC + 0.1 ? { manoI: [385 + 10 * tira, 1600], manoD: [640, 1560 + 12 * tira] } : {}) }); cinturon(c, u, { y: 1330 }); });
    const k = p.rango(t, CLIC, CLIC + 0.25); if (k > 0 && k < 1) e.pieza(c, (g) => p.estrella(g, 370, 1560, 10, 210 * p.llega(k), 90 * p.llega(k), t), "#ffc93c");
    aguaDentro(c, 1490 + 14 * Math.sin(t * 3), t);
  });
  fila(c, [p.rango(t, CLIC, CLIC + 0.45), 0, 0, 0]);
}
