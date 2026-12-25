// «The power is out. Never use the grill inside the house.» Se va la luz; Lola, con manta, empuja la barbacoa encendida al salón; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, barbacoa, gente, letrero, manta, prohibido, sala, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FUERA = f.en("out"), NUNCA = f.en("never"), PARRILLA = f.en("grill");
export function pinta(c, t) {
  const on = t < 0.4, u = p.llega(p.rango(t, FUERA - 0.2, NUNCA + 0.3)), w = Math.sin(t * 9), X = p.mezcla(1500, 720, u);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.12], [FUERA, 1.02], [NUNCA, 1], [PARRILLA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    sala(c, t, { luz: on ? 1 : 0, vela: on ? 0 : X }); sombra(c, 270, 1996, 170); const r = gente(c, LOL, { x: 270, suelo: 1990, alto: 900, pose: u > 0.05 ? "tiembla" : "quieto", cara: on ? "feliz" : u > 0.5 ? "contento" : "susto", mira: u > 0.05 ? 0.8 : 0, miraY: u > 0.05 ? 0 : -0.5, giro: 0.02 * w, t }); if (!on) manta(c, r); if (u > 0) { sombra(c, X, 2000, 220); barbacoa(c, X, 2000 - 8 * Math.abs(w) * (1 - u), 1.1, t, { mira: -0.7, humo: 1 }); } if (t > 0.5 && t < NUNCA - 0.1) letrero(c, 540, 870, "click.", 124, { fondo: "#2b2a45", color: "#ffd23f", ang: -0.03, k: p.rebota(p.rango(t, 0.5, 0.7)) }); prohibido(c, 720, 1700, 270, t > PARRILLA - 0.1 ? p.rebota(p.rango(t, PARRILLA - 0.1, PARRILLA + 0.1)) : 0);
  });
}
