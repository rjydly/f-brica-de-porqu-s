// «Now, the smoke. It fills the cabin from the top. So stay low.» El humo baja del techo; Nora se agacha por debajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, cabina, fum, sombra, letrero, flecha, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(7);
export const empieza = "now@7", FUM = f.en("smoke"), OMPLE = f.en("fills"), DALT = f.en("top"), BAIX = f.en("low");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BAIX, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde - 0.2, DALT + 0.1)), n = t > f.en("so") - 0.05; cabina(c, t, { fosc: 0.15 }); const y = p.mezcla(960, 1500, u); const X = 520 + (n ? 90 * Math.sin((t - f.en("so")) * 0.9) : 0); [[ABUELO, 170, 780], [SAMIR, 900, 860]].forEach(([Q, x, H], i) => { sombra(c, x, 2106, 140); gente(c, Q, { x, suelo: 2100, alto: n ? H * 0.98 : H, pose: n ? "agachado" : "boca", cara: n ? "preocupado" : "ahogo", t: t + i }); }); fum(c, t, y); sombra(c, X, 2130, 190); gente(c, JO, { x: X, suelo: 2124, alto: 960, pose: n ? "agachado" : "boca", cara: n ? "listo" : "ahogo", mira: 0.6, t }); if (n) for (const x of [150, 930]) flecha(c, x, 1180 + 30 * Math.sin(t * 6), 170, 1.571, "#ffd23f", { ancho: 76, k: entra(t, BAIX - 0.2) }); letrero(c, 540, 850, n ? "stay LOW" : t > DALT - 0.4 ? "from the TOP" : "the SMOKE", n ? 176 : t > DALT - 0.4 ? 126 : 146, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? BAIX - 0.2 : t > DALT - 0.4 ? DALT - 0.3 : FUM - 0.1), ang: -0.03 });
  });
}
