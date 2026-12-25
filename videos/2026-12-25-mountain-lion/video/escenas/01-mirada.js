// «A mountain lion is staring at you. Never bend down.» El puma, enorme, mira fijo; Nora se agacha a atarse el zapato; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, gente, monte, prohibido, puma, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MIRA = f.en("staring"), NUNCA = f.en("never"), AGACHA = f.en("down");
export function pinta(c, t) {
  const g = t > MIRA + 0.35, u = p.suaviza(p.rango(t, 0, MIRA)), w = Math.sin(t * 3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.1], [MIRA, 1.02], [NUNCA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    monte(c, t); sombra(c, 270, 1990, 330); puma(c, p.mezcla(170, 230, u), 1980 + 4 * w, 1.05, t, { baja: 0.25 + 0.05 * w, boca: g ? "feliz" : "raya", cejas: 0.9, miraX: 0.9 }); sombra(c, 790, 1996, 170); gente(c, NORA2, { x: 790, suelo: 1990, alto: 860, pose: g ? "agachado" : "quieto", cara: g ? "listo" : "susto", mira: g ? 0.3 : -0.9, miraY: g ? 0.8 : 0, giro: g ? 0 : 0.02 * Math.sin(t * 20), t, ...(g ? { manoI: [750, 1940 + 5 * Math.sin(t * 14)], manoD: [800, 1940 - 5 * Math.sin(t * 14)] } : {}) }); prohibido(c, 790, 1790, 200, t > AGACHA - 0.12 ? p.rebota(p.rango(t, AGACHA - 0.12, AGACHA + 0.06)) : 0);
  });
}
