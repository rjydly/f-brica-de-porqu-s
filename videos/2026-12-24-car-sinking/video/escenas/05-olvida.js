// «So forget the phone, and remember four words.» Nora lanza el móvil por la ventana, un pato lo ve pasar, y caen cuatro casillas vacías.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aguaDentro, alVolante, cabina, fila, movil, planchazo } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", LANZA = f.en("forget") + 0.12, CASILLAS = f.en("four");
export function pinta(c, t) {
  const u = p.rango(t, LANZA, LANZA + 0.55), baja = p.suaviza(p.rango(t, f.en("and"), f.en("and") + 0.4));
  p.pantalla(c, { x: 540 + 40 * p.latido(t, LANZA + 0.1, 0.3), y: p.mezcla(1000, 930, baja), zoom: p.mezcla(1.1, 0.98, baja) }, () => {
    cabina(c, t, { ladea: 0.03 * Math.sin(t * 2), fuera: 840, ventana: 0 });
    e.objeto(c, (c) => { alVolante(c, t, { cara: t < LANZA ? "enfado" : t < CASILLAS ? "listo" : "susto", mira: t < LANZA + 0.4 ? 0.8 : 0, miraY: t > CASILLAS ? -0.9 : 0, giro: p.recorrido([[f.desde, 0], [LANZA - 0.1, -0.14], [LANZA + 0.08, 0.16], [LANZA + 0.5, 0]])(t), manoD: t < LANZA + 0.5 ? p.recorrido([[f.desde, 0], [LANZA - 0.1, 1], [LANZA + 0.08, 2], [LANZA + 0.5, 3]])(t) < 1 ? [760, 1120] : [900, 1210] : undefined }); });
    if (u < 1) { const x = p.mezcla(780, 1300, u), y = p.mezcla(1090, 900, u) - 220 * Math.sin(Math.PI * u); e.objeto(c, (c) => movil(c, x, y, 230 * (1 - 0.35 * u), 0.2 + u * 12, { llama: 1 })); }
    aguaDentro(c, 1400 + 20 * Math.sin(t * 3), t);
  });
  fila(c, [0, 0, 0, 0], { sale: p.rango(t, CASILLAS - 0.05, CASILLAS + 0.6) });
}
