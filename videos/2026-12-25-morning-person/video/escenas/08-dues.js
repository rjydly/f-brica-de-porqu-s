// «And everything was going perfectly, until two in the afternoon.» Teo, radiante, con café y sol que aplaude; a las dos, el sol se queda mirando y a Teo se le cae un párpado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COR, alarma, cafe, fondo, gente, letrero, sol, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", PERFECTO = f.en("perfectly"), DOS = f.en("two");
export function pinta(c, t) {
  const g = t > f.en("until") - 0.05, u = p.rango(t, DOS - 0.2, f.hasta + 0.3), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [PERFECTO, 1], [DOS, 1.08], [f.hasta + 0.4, 1.18]])(t) }, () => {
    fondo(c, g ? "#ffc98a" : "#9edcf5", g ? "#ffc07a" : "#92d4ef", 1880, g ? "#c98a5c" : "#7fcf7a"); sol(c, 860, 1180, 130, t, { boca: g ? "o" : "risa", cejas: g ? -0.7 : 0, mira: -0.7 }); sombra(c, 440, 1996, 180); const r = gente(c, COR, { x: 440, suelo: 1990, alto: 960, pose: g ? "quieto" : "jarras", cara: u > 0.35 ? "dormido" : g ? "ahogo" : "feliz", mira: 0, giro: g ? 0.16 * u + 0.03 * w : 0.04 * w, t, ...(g ? { manoD: [610, 1650 + 60 * u] } : { manoD: [610, 1560 + 14 * w] }) }); cafe(c, r.manoD[0] + 30, r.manoD[1] + 30, 0.95, t); if (g) alarma(c, 850, 1850, 150, t, { boca: "o", cejas: -0.7, hora: [0, 0.1667], mira: -0.6 }); letrero(c, 540, 870, g ? "2:00 pm" : "perfect", 130, { fondo: g ? "#ff5c5c" : "#8fe05c", color: g ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, g ? DOS - 0.2 : PERFECTO - 0.2, (g ? DOS - 0.2 : PERFECTO - 0.2) + 0.2)) * (g && t < DOS - 0.2 ? 0 : 1), ang: -0.03 });
  });
}
