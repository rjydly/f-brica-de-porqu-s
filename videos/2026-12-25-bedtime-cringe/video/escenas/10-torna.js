// «Bad night? The ouch stays.» Las tres de la mañana; la bolsa vuelve a entrar por la ventana y se sienta al pie de la cama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRP, bolsa, cama, letrero, nit } from "../comun.js";
const f = voz.frase(10);
export const empieza = "bad@10", AY = f.en("ouch"), QUEDA = f.en("stays");
export function pinta(c, t) {
  const v = p.rango(t, f.en("the") - 0.15, QUEDA - 0.05), g = v >= 1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [AY, 1], [QUEDA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    nit(c, t); cama(c, IRP, t, { x: 370, s: 0.95, y: 60, cara: g ? "enfado" : "preocupado", mira: v > 0 ? 0.9 : 0.6 * Math.sin(t * 4), giro: v > 0 ? 0 : 0.1 * Math.sin(t * 6) }); if (v > 0) bolsa(c, p.mezcla(890, 830, v), p.mezcla(1240, 2000, v) - 160 * Math.sin(v * 3.14), p.mezcla(0.4, 0.95, v) * (g ? 1 + 0.12 * p.latido(t, QUEDA, 0.12) : 1), t, { ang: (1 - v) * -1.2, mira: g ? -0.8 : 0, cejas: 0.9 }); letrero(c, 540, 870, g ? "I'm back" : "3:07 AM", 130, { fondo: g ? "#ffd23f" : "#2b2a45", color: g ? "#1f1b3d" : "#ff5c5c", k: g ? p.rebota(p.rango(t, QUEDA - 0.05, QUEDA + 0.15)) : 1, ang: g ? -0.04 : 0 }); void AY;
  });
}
