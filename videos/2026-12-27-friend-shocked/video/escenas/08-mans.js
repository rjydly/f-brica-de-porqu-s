// «So. Hands off. And kill the power.» Lola levanta las manos y sigue con los ojos el cable hasta el enchufe, que ya sospecha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, LOL, endoll, sombra, letrero, flecha } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", MANS = f.en("hands"), LLUM = f.en("power");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MANS, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffe9a8", "#ffe39a", 2060, "#e0a84c"); const n = t > f.en("and") - 0.05; endoll(c, 830, 1560, 0.95 + (n ? 0.06 * w : 0), t, { boca: n ? "o" : "risa", cejas: n ? -0.7 : 0.6, mira: -0.8, ang: n ? 0.05 * Math.sin(t * 20) : 0 }); tira(c, [830, 1700, 800, 2040, 420, 2070 + 6 * w], 22, "#33324f"); e.objeto(c, (c) => e.caja(c, 790, 1650, 80, 70, 20, "#33324f")); sombra(c, 330, 2056, 190); gente(c, LOL, { x: 330, suelo: 2050 - 14 * Math.abs(w), alto: 980, pose: "arriba", cara: n ? "listo" : "susto", mira: 0.9, giro: 0.03 * w, t }); if (n) flecha(c, 830, 1270, 190, 1.571, "#ff3b4e", { ancho: 80, k: entra(t, LLUM - 0.2) }); letrero(c, 540, 850, n ? "2. power OFF" : "1. hands OFF", 134, { fondo: n ? "#ffd23f" : "#8fe05c", k: entra(t, n ? LLUM - 0.25 : MANS - 0.1), ang: -0.03 });
  });
}
