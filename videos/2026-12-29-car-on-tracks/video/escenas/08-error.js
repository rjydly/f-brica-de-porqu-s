// «So your legs say, run the other way. And that's the mistake.» Desde arriba: los dos corren vía abajo, en la misma dirección que el tren; tachado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, dalt, trenD, cotxeD, sombra, letrero, prohibido, flecha, TEO } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", CORRE = f.en("run"), ALTRE = f.en("other"), ERROR = f.en("mistake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ERROR, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dalt(c, t); const u = p.rango(t, f.desde - 0.2, FIN + 0.4); trenD(c, 700 + 260 * u); cotxeD(c, 540, 1515, 0.02); const m = t > ERROR - 0.15; if (m) prohibido(c, 540, 1950, 230, entra(t, ERROR - 0.1)); const y = 1840 + 180 * u; sombra(c, 520, y + 6, 70); gente(c, TEO, { x: 520, suelo: y, alto: 330, pose: "corre", cara: "susto", mira: 0.5, t }); gente(c, PETIT, { x: 610, suelo: y - 20, alto: 240, pose: "corre", cara: "susto", mira: 0.5, t: t + 0.3 }); flecha(c, 830, 1700 + 20 * w, 380, 1.571, m ? "#ff3b4e" : "#fff", { ancho: 80, k: entra(t, CORRE - 0.1) }); letrero(c, 540, 850, m ? "the MISTAKE" : "run that way?", m ? 136 : 118, { fondo: m ? "#ff3b4e" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? ERROR - 0.05 : ALTRE - 0.3), ang: -0.03 });
  });
}
