// «He’s as heavy as a piano, on four stilts. And he’s in a bad mood.» Balancín: a un lado el piano, al otro el alce; quedan a la par; el alce mira el piano y bufa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alce, letrero, piano, polvo, rayos, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "he's@3", PIANO = f.en("piano"), ZANCOS = f.en("stilts"), HUMOR = f.en("mood");
export function pinta(c, t) {
  const y = p.mezcla(400, 1780, p.rango(t, PIANO - 0.3, PIANO) ** 2), a = t < PIANO ? 0.13 : 0.13 * Math.exp(-(t - PIANO) * 3) * Math.cos((t - PIANO) * 9), l = Math.tan(a);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [PIANO, 1], [ZANCOS, 1.04], [HUMOR, 1.05], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#58b8e8", "#66c4f0", 1300); sombra(c, 540, 2060, 420); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[400, 2050], [540, 1830], [680, 2050]]), "#ffd23f"); c.save(); c.translate(540, 1820); c.rotate(a * -1); e.caja(c, -520, -24, 1040, 48, 20, "#ff5c8a"); c.restore(); }); alce(c, 260, 1796 + 280 * l, 0.57, t, { cara: "enfado", vapor: t > HUMOR - 0.3, eriza: t > HUMOR - 0.3 ? 1 : 0 }); if (t > PIANO - 0.3) piano(c, 835, y - (t > PIANO ? 300 * l : 0) + 14, 0.72, t, { cara: t > HUMOR - 0.3 ? "mal" : "o" }); if (t > PIANO) polvo(c, 840, 1800, 260, p.rango(t, PIANO, PIANO + 0.5)); if (t > ZANCOS - 0.2 && t < HUMOR - 0.3) letrero(c, 330, 1930, "stilts", 100, { k: p.rebota(p.rango(t, ZANCOS - 0.2, ZANCOS)), ang: -0.04 }); if (t > PIANO) letrero(c, 540, 850, "1,000 lb = 1,000 lb", 92, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, PIANO, PIANO + 0.2)), ang: 0.02 });
  });
}
