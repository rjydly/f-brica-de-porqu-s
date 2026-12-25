// «And you. You’ve been hearing about yawns for a minute now. Don’t do it. Don’t.» Nora se acerca a la cámara señalando; el bostezo con patas trepa por el cristal; le tiembla la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosteza, bostezo, estallido, gente, rayos, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "and@14", TU = f.en("you"), MINUTO = f.en("minute"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), z = p.rango(t, f.desde, NO), d = t > NO - 0.1, a = p.rango(t, TU + 0.4, NO);
  p.pantalla(c, { x: 540, y: p.mezcla(1150, 1240, z), zoom: p.mezcla(1.0, 1.32, z) + 0.12 * p.rango(t, NO, f.hasta + 0.3) }, () => {
    rayos(c, t, "#5a3f8c", "#654a9a", 1250); const r = gente(c, NORA, { x: 540, suelo: 2230, alto: 1160, pose: d ? "boca" : "quieto", cara: d ? "susto" : "listo", mira: 0, giro: 0.03 * w + (d ? 0.012 * Math.sin(t * 44) : 0), t }); void r; if (!d) bostezo(c, p.mezcla(120, 900, a) + 20 * w, p.mezcla(1950, 1300, a) - 60 * Math.abs(Math.sin(t * 7)), 1.0, t, { ang: 0.2 * w }); else bostezo(c, 870, 1360 - 50 * Math.abs(Math.sin(t * 8)), 0.95, t, { ang: 0.2 * w }); if (d) texto(c, 540, 1750, "DON'T", 160, { color: "#ff5c6c", contorno: "#fff", k: p.rebota(p.rango(t, NO - 0.05, NO + 0.12)) * (1 + 0.12 * p.latido(t, f.hasta - 0.1, 0.25)), ang: 0.04 * w });
  });
}
