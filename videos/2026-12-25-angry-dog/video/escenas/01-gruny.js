// «An angry dog is coming at you. Never run.» El perro, a primer término, gruñe y avanza; Bruno se queda con el pie en el aire y sale disparado: cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, gente, perro, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, VIENE = f.en("coming"), NUNCA = f.en("never"), CORRE = f.en("run");
export function pinta(c, t) {
  const n = t > NUNCA - 0.05, u = p.rango(t, 0, NUNCA), w = Math.sin(t * 6), x = 770 + (n ? 40 * p.rango(t, NUNCA, f.hasta) : 0);
  p.pantalla(c, { x: 540 + 4 * Math.sin(t * 46) * u, y: 1150, zoom: p.recorrido([[0, 1.1], [VIENE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    calle(c, t, { corre: n ? 1 : 0 }); sombra(c, x, 1936, 150); if (n) polvo(c, x - 90, 1930, 200, (t * 2.6) % 1, { dir: -1 }); gente(c, BRUNO, { x, suelo: 1930, alto: 900, pose: n ? "corre" : t > VIENE - 0.2 ? "arriba" : "quieto", cara: t > 0.25 ? "grito" : "susto", mira: n ? 1 : -1, ritmo: 1.4, giro: 0.03 * w, t }); sombra(c, 230, 2076, 330); perro(c, p.mezcla(110, 160, u), 2070, p.mezcla(0.95, 1.1, u), t, { corre: n ? 1 : 0, abre: 0.4 + 0.4 * Math.abs(Math.sin(t * 9)) }); prohibido(c, 760, 1440, 235, t > CORRE - 0.05 ? p.rebota(p.rango(t, CORRE - 0.05, CORRE + 0.12)) : 0);
  });
}
