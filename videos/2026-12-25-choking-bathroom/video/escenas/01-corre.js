// «You’re choking on a piece of steak. Never go to the bathroom.» Samir se pone morado en la mesa; sale corriendo hacia la puerta del baño: cruz en la puerta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ROJO, SAMIR, estallido, gente, mesa, polvo, prohibido, puerta, resto, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ATRAGANTA = f.en("choking"), NUNCA = f.en("never"), BAÑO = f.en("bathroom");
export function pinta(c, t) {
  const n = t > NUNCA - 0.15, u = p.rango(t, NUNCA - 0.15, BAÑO + 0.4), w = Math.sin(t * 16), v = p.suaviza(p.rango(t, NUNCA - 0.3, NUNCA + 0.1));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[0, 1.1], [ATRAGANTA, 1.18], [NUNCA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    resto(c, t); if (v > 0) puerta(c, p.mezcla(1400, 850, v), 1800, 1.0, { abre: 0.3 * p.rango(t, BAÑO, BAÑO + 0.3) }); if (!n) { gente(c, SAMIR, { x: 540 + 6 * w, suelo: 2000, alto: 1080, pose: "cuello", cara: "ahogo", mira: 0, giro: 0.03 * w, t, tinte: ["#c04aa0", 0.2 + 0.25 * p.rango(t, 0, NUNCA)] }); mesa(c, 540, 1770, 1.2, t, { bote: 24 * Math.abs(w) }); } else { mesa(c, 60, 1800, 0.9, t); const x = p.mezcla(300, 470, u); sombra(c, x, 1986, 170); polvo(c, x - 100, 1980, 200, (t * 2.6) % 1, { dir: -1 }); gente(c, SAMIR, { x, suelo: 1980, alto: 960, pose: "corre", ritmo: 1.4, cara: "ahogo", mira: 1, t, tinte: ROJO }); } prohibido(c, 850, 1400, 230, t > BAÑO - 0.05 ? p.rebota(p.rango(t, BAÑO - 0.05, BAÑO + 0.12)) : 0);
  });
}
