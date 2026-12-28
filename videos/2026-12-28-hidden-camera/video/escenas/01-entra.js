// «Your phone can find a hidden camera in your Airbnb. And you don't need an app.» Nora entra con la maleta; el reloj de la mesita tiene algo que brilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, pis, maleta, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CAMERA = f.en("camera"), APP = f.en("app");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [CAMERA - 0.2, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, -0.4, 0.9)), n = t > CAMERA - 0.35; pis(c, t, { obre: 1, ull: n ? entra(t, CAMERA - 0.35) : 0 }); const x = p.mezcla(-40, 280, u); maleta(c, x - 190, 2050, 0.95, 0.05 * w * (1 - u)); sombra(c, x, 2036, 180); gente(c, NORA, { x, suelo: 2030, alto: 1000, pose: u < 1 ? "camina" : "quieto", cara: n ? "susto" : "contento", mira: 0.9, miraY: n ? 0.3 : 0, t, manoD: n ? [440, 1500 + 6 * w] : undefined }); if (n) movil(c, 470, 1440 + 6 * w, 0.42, t, { ang: 0.1 }); const m = t > f.en("and") - 0.05; letrero(c, 540, 850, m ? "no app" : "HIDDEN CAMERA", m ? 146 : 108, { fondo: m ? "#8fe05c" : "#ff3b4e", color: m ? undefined : "#fff", k: entra(t, m ? APP - 0.3 : CAMERA - 0.35), ang: -0.03 });
  });
}
