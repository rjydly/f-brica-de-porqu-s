// «Send this to the friend who stands up before the plane stops.» Samir ya de pie con la mochila, el avión todavía rodando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, cabina, seient, sombra, tiembla, letrero, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", AMIC = f.en("friend"), DRET = f.en("stands"), PARA = f.en("stops");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const v = t > PARA - 0.15, [sx] = tiembla(t, PARA - 0.1, 0.5, 26); cabina(c, t, { foc: 0, x: t * 60, obert: 0 }); [150, 930].forEach((x, i) => { gente(c, i ? ABUELO : LOLA, { x, suelo: 2250, alto: 800, pose: "quieto", cara: "enfado", mira: i ? -0.8 : 0.8, t: t + i }); }); const u = p.rebota(p.rango(t, DRET - 0.2, DRET + 0.1)), g = v ? 0.28 * p.rango(t, PARA - 0.1, PARA + 0.15) : 0.04 * Math.sin(t * 7); sombra(c, 540, 2136, 180); gente(c, SAMIR, { x: 540 + sx, suelo: 2130 + 260 * (1 - Math.min(1, u)), alto: 1000, pose: v ? "arriba" : "jarras", cara: v ? "susto" : "listo", mira: 0.5, giro: g, t }); [150, 930].forEach((x) => seient(c, x, 2420, 1.15)); letrero(c, 540, 850, "THIS friend", 134, { fondo: "#ffd23f", k: entra(t, AMIC - 0.1), ang: -0.03 });
  });
}
