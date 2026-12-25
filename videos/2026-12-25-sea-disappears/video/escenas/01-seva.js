// «The sea just disappeared. Never go look.» El mar se va como por un desagüe; quedan peces dando saltos; Iris corre hacia ellos: cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, playa, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SE_VA = f.en("just"), NUNCA = f.en("never"), MIRA = f.en("look");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, 0.15, f.en("disappeared") + 0.35)), n = t > NUNCA - 0.05, u = p.rango(t, NUNCA - 0.05, MIRA + 0.5), b = Math.sin(t * 6), y = p.mezcla(2010, 1690, u), al = p.mezcla(980, 720, u);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[0, 1.1], [NUNCA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    playa(c, t, { fuga: g, peces: g > 0.3 }); sombra(c, 540, y + 6, al * 0.19); if (n && u < 1) polvo(c, 480, y, 180, (t * 2.4) % 1, { dir: -1 }); gente(c, IRIS, { x: 540, suelo: y, alto: al, pose: n ? "corre" : g > 0.4 ? "arriba" : "quieto", cara: n ? "feliz" : g > 0.15 ? "susto" : "contento", mira: n ? 0.8 : 0, miraY: g > 0.15 && !n ? 0.4 : 0, giro: 0.04 * b, t }); prohibido(c, 540, 1420, 300, t > MIRA - 0.05 ? p.rebota(p.rango(t, MIRA - 0.05, MIRA + 0.12)) : 0);
  });
}
