// «You were ten cookies. Good morning. Good night. Did you eat?» Iris, metida en el bote con la etiqueta YOU, lanza un mensaje con cada frase; se le amontonan alrededor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bocadillo, bote, gente, rayos, sombra } from "../comun.js";
const f = voz.frase(11), good = (voz.palabras ?? []).filter((q) => q.frase === 11 && /^good/i.test(q.dice));
export const empieza = "you@11", DIEZ = f.en("ten"), MSG = [good[0]?.desde ?? f.en("morning"), good[1]?.desde ?? f.en("night"), f.en("did")];
export function pinta(c, t) {
  const w = Math.sin(t * 8), g = Math.max(...MSG.map((T) => p.latido(t, T + 0.05, 0.22)));
  p.pantalla(c, { x: 540, y: 1120, zoom: p.recorrido([[f.desde, 1.16], [MSG[0], 1.02], [MSG[2], 1], [f.hasta + 0.5, 1.08]])(t) }, () => {
    rayos(c, t, "#ff8fb0", "#ff9dbb"); c.fillStyle = "#e06a90"; c.fillRect(-900, 1880, 2900, 1400); sombra(c, 540, 1926, 340); bote(c, 540, 1920, 1.2, (c) => { gente(c, IRIS, { x: 0, suelo: 200 - 50 * g, alto: 860, pose: "quieto", cara: g > 0.2 ? "grito" : "contento", giro: 0.05 * w, t, manoI: [-110, -330 - 40 * g], manoD: [110, -330 - 40 * g] }); e.objeto(c, (c) => { c.save(); c.translate(0, -340 - 40 * g); e.caja(c, -44, -80, 88, 160, 16, "#2b2a45"); c.restore(); }); }, { tapa: 0, etiqueta: "YOU" }); [["good morning!", 370, 700], ["good night!", 740, 860], ["did you eat?", 380, 1010]].forEach(([s, x, y], i) => { const k = t > MSG[i] - 0.05 ? p.rebota(p.rango(t, MSG[i] - 0.05, MSG[i] + 0.14)) : 0; bocadillo(c, x, y + 10 * Math.sin(t * 6 + i), s, 92, k, { mio: 1, ang: 0.05 * Math.sin(t * 4 + i * 2) }); });
  });
}
