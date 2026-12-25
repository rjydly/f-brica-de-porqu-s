// «Step three. Go to bed at nine. Look at the ceiling until one.» El techo, con cara, mira a Teo; Teo mira al techo; el reloj corre de las nueve a la una.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PJ, alarma, cama, gente, letrero, manta, nit, ojos } from "../comun.js";
const f = voz.frase(5);
export const empieza = "step@5", NUEVE = f.en("nine"), TECHO = f.en("ceiling"), UNA = f.en("one");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.en("look") - 0.1, UNA + 0.1)), h = 9 + 4 * u, g = t > f.en("look") - 0.1, w = Math.sin(t * 3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NUEVE, 1.02], [TECHO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nit(c, t, { luna: 0 }); if (g) { const k = p.llega(p.rango(t, f.en("look") - 0.1, f.en("look") + 0.25)); e.objeto(c, (c) => e.caja(c, -200, p.mezcla(600, 1000, k), 1480, 230, 20, "#8f9ce0")); ojos(c, 420, p.mezcla(700, 1110, k), 2, t, { boca: "raya", miraY: 0.9, cejas: 0.2 * w }); } cama(c, 440, 2040, 1); gente(c, PJ, { x: 420, suelo: 1840, alto: 820, pose: "tumbado", cara: g ? "normal" : "contento", miraY: 0, t }); manta(c, 440, 2040, 1, t); alarma(c, 940, 1540, 105, t, { boca: "raya", cierra: 0, hora: [(h % 1) * 1.0, (h % 12) / 12], cejas: 0.4 }); e.objeto(c, (c) => { e.caja(c, 850, 1690, 190, 350, 16, "#a8613a"); e.caja(c, 880, 1760, 130, 90, 10, "#c98a5c"); }); letrero(c, 540, 870, g ? `${Math.floor((h - 1) % 12) + 1}:${String(Math.floor((h % 1) * 60)).padStart(2, "0")}` : t > NUEVE - 0.2 ? "9:00" : "step 3", 132, { fondo: g ? "#2b2a45" : "#ffd23f", color: g ? "#8fe05c" : "#1f1b3d", k: p.rebota(p.rango(t, g ? f.en("look") : t > NUEVE - 0.2 ? NUEVE - 0.2 : f.desde, (g ? f.en("look") : t > NUEVE - 0.2 ? NUEVE - 0.2 : f.desde) + 0.2)), ang: 0 });
  });
}
