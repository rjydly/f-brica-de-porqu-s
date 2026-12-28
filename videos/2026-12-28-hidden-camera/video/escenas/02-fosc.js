// «Before you unpack, close the curtains, and turn off the lights.» Nora corre las cortinas y apaga la luz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, pis, fosc, maleta, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(2);
export const empieza = "before@2", ABANS = f.en("unpack"), CORTINA = f.en("curtains"), LLUMS = f.en("lights");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CORTINA, 1.04], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.en("close") - 0.1, CORTINA + 0.2)), off = t > LLUMS - 0.05; pis(c, t, { obre: 1 - u }); const h = t > f.en("close") - 0.2 && !off; maleta(c, 120, 2080, 0.85); sombra(c, 400, 2036, 180); gente(c, NORA, { x: 400, suelo: 2030, alto: 1000, pose: "quieto", cara: off ? "listo" : "normal", mira: off ? 0.6 : -0.6, t, manoI: h ? [p.mezcla(190, 270, u), 1430] : undefined }); if (off) fosc(c, 0, 0, 0, 0.72); letrero(c, 540, 850, off ? "lights OFF" : t > CORTINA - 0.2 ? "curtains" : "don't unpack yet", off ? 146 : t > CORTINA - 0.2 ? 136 : 104, { fondo: off ? "#ffd23f" : "#fff", k: entra(t, off ? LLUMS - 0.05 : t > CORTINA - 0.2 ? CORTINA - 0.2 : ABANS - 0.2), ang: -0.03 });
  });
}
