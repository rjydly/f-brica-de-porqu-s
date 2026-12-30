// «You're locked in a car trunk. Stop kicking.» Teo, encogido en el maletero a oscuras, da patadas a la tapa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dins, teoDins, cop1, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, TANCAT = f.en("locked"), MALETER = f.en("trunk"), PARA = f.en("Stop"), COPS = f.en("kicking");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [PARA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PARA - 0.05, q = n ? 0 : Math.max(0, Math.sin(t * 11)); dins(c, t, { llum: 0.75, cop: q }); teoDins(c, t, { cara: n ? "ahogo" : "grito", giro: n ? 0 : 0.04 * Math.sin(t * 22), manoD: [600, 1480 - 60 * q], manoI: [300, 1500 - 60 * (1 - q)], fosc: 0.3 }); if (!n) { for (let i = 0; i < 5; i++) cop1(c, i % 2 ? 820 : 760, 1290 + (i % 3) * 60, t, 0.05 + i * 0.4, "BAM", i % 2 ? 0.15 : -0.15); } letrero(c, 540, 850, n ? "STOP kicking" : "LOCKED IN", n ? 130 : 156, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? PARA : 0.1), ang: -0.03 });
  });
}
