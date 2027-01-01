// «The waiter said, enjoy your meal. And you said, you too. Why?» El camarero deja el plato; Teo, rojo como un tomate.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, CAMB, restaurant, taula, corbati, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MEAL = f.en("meal"), TU = f.en('you', 2), PER = f.en("Why");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [TU, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TU - 0.1, m = t > PER - 0.1, u = p.rango(t, TU + 0.2, TU + 0.7); restaurant(c, t); sombra(c, 790, 2080, 180); const h = gente(c, CAMB, { x: 790, suelo: 2070, alto: 1010, pose: "quieto", cara: n ? "duda" : "feliz", habla: !n, mira: n ? -0.3 : -0.6, t, manoI: [590, 1760] }); corbati(c, h); gente(c, TEO, { x: 300, suelo: 2290, alto: 960, pose: m ? "cabeza" : "quieto", cara: n ? "susto" : "contento", habla: n && !m, mira: m ? 0 : 0.7, miraY: -0.3, tinte: ["#ff4a4a", 0.5 * u], t }); taula(c, 440, 2010, 0.9, t); if (n && !m) bocadillo(c, 300, 1190, "YOU TOO!", 92, entra(t, TU - 0.1), { lado: 1 }); if (!n && t > 0.2) bocadillo(c, 620, 1010, "enjoy your meal", 64, entra(t, 0.25), { lado: -1 }); if (m) letrero(c, 540, 850, "WHY?!", 230, { fondo: "#ff3b4e", color: "#fff", k: entra(t, PER - 0.05), ang: -0.03 });
  });
}
