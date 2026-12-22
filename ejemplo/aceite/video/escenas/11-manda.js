// «Send this to someone who always walks away from the stove.» Teo se va tan tranquilo mirando el móvil y, detrás, la sartén empieza a arder.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FOGON, SUELO, cocina, sarten, sombra } from "../comun.js";

export const empieza = "send@11";
const F = voz.frase(11);
export const ANDA = F.en("walks"), ARDE = F.en("away");

export function pinta(c, t) {
  const f = p.llega(p.rango(t, ARDE, ARDE + 0.7)), x = p.recorrido([[F.desde, 520], [ANDA - 0.2, 470], [F.hasta, 250]])(t);
  p.pantalla(c, { x: 560, y: 1000, zoom: p.recorrido([[F.desde, 1.12], [ARDE, 1.08], [F.hasta, 1]])(t) }, () => {
    cocina(c, t, { luz: 0.6 * f, mando: -1.57 });
    sarten(c, FOGON.x + 60, FOGON.y - 12, 330, t, { fuego: 0.12 + 0.88 * f, alto: 0.95 });
    sombra(c, x, SUELO + 24, 190);
    const mano = [x - 215, 1225 + 6 * Math.sin(t * 6)];
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: SUELO + 20, alto: 1010, quien: "teo", pose: "camina", cara: "contento", mira: -1, miraY: 0.5, t, ritmo: 0.9, manoI: mano,
      delante: (c, r) => { c.save(); c.translate(r.manoI[0] - 4, r.manoI[1] - 62); c.rotate(-0.2); e.caja(c, -44, -84, 88, 160, 16, "#2b2f4a"); e.caja(c, -34, -72, 68, 130, 8, "principal", { plano: true, sinBorde: true }); c.restore(); } }));
  });
}
