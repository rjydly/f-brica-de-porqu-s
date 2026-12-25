// «Send this to the friend who just started humming.» Bruno tararea en el sofá, feliz; le empiezan a llover chicles, y uno le hace de sombrero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, chicle, fondo, gente, letrero, notitas, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGO = f.en("friend"), TARAREA = f.en("humming");
export function pinta(c, t) {
  const w = Math.sin(t * 6), n = t > TARAREA + 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [AMIGO, 1.06], [TARAREA, 1.02], [f.hasta + 0.6, 1.12]])(t) }, () => {
    fondo(c, "#a8dcff", "#9bd3fa", 1880, "#7f9fd0"); e.objeto(c, (c) => { e.caja(c, 160, 1420, 760, 380, 80, "#ff8f5c"); e.caja(c, 110, 1660, 860, 240, 60, "#ff9f70"); e.caja(c, 90, 1560, 140, 340, 60, "#ff8f5c"); e.caja(c, 850, 1560, 140, 340, 60, "#ff8f5c"); }); sombra(c, 540, 2006, 200); const r = gente(c, BRUNO, { x: 540, suelo: 2000, alto: 860, pose: n ? "jarras" : "quieto", cara: n ? "duda" : "contento", mira: n ? 0.7 : 0.3 * w, miraY: n ? -0.7 : 0, giro: n ? 0.02 * w : 0.09 * w, t }); if (!n) notitas(c, r.boca[0] + 170, r.boca[1] - 60, t, { alto: 460, ancho: 260, n: 6 }); for (let i = 0; i < 9; i++) { const T = TARAREA - 0.25 + i * 0.12, u = p.rango(t, T, T + 0.4), x = [180, 900, 330, 760, 90, 980, 250, 840, 440][i], y = [1960, 1970, 1990, 1985, 2010, 2020, 2030, 2040, 2045][i]; if (u > 0) { c.save(); c.translate(x, p.mezcla(640, y - 60, u * u) - 60 * Math.sin(Math.PI * p.rango(t, T + 0.4, T + 0.6))); c.rotate((1 - u) * 5 + (i % 2 ? 0.4 : -0.5)); e.objeto(c, (c) => { e.caja(c, -36, -62, 72, 124, 14, ["#ff9ac6", "#8fe05c", "#4cc3ff"][i % 3]); e.caja(c, -36, 20, 72, 42, 10, "#e8eef8"); }); c.restore(); } } const h = p.rango(t, TARAREA - 0.1, TARAREA + 0.2); if (h > 0) chicle(c, r.cabeza[0], p.mezcla(700, r.cabeza[1] - r.radio * 1.0 - 82, h * h), 0.52, t, { boca: "feliz", cejas: 0.6, miraY: 0.7, capa: 1, piernas: 0, ang: 0.08 * w }); if (t > AMIGO - 0.1 && !n) letrero(c, 420, 860, "hmm hmm", 104, { k: p.rebota(p.rango(t, AMIGO - 0.1, AMIGO + 0.1)), ang: -0.05 });
  });
}
