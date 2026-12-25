// «So stop. Stand still. Like a tree. Boring.» Frenazo; Bruno, tieso, echa ramas y hojas; un pájaro se le posa en la cabeza y pone un huevo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, gente, letrero, ojos, perro, polvo, sombra, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", PARA = f.en("stop"), ARBOL = f.en("tree"), SOSO = f.en("boring");
export function pinta(c, t) {
  const g = p.rebota(p.rango(t, ARBOL - 0.25, ARBOL + 0.05)), s = p.llega(p.rango(t, ARBOL + 0.2, SOSO)), w = Math.sin(t * 3), fr = p.rango(t, f.desde - 0.05, PARA + 0.15);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [PARA, 1.1], [ARBOL, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    calle(c, t); sombra(c, 690, 1986, 180); const r = gente(c, BRUNO, { x: 690, suelo: 1980, alto: 1000, pose: "quieto", cara: g > 0.3 ? "normal" : "susto", mira: g > 0.3 ? 0.9 * Math.sign(Math.sin(t * 2.2)) : -1, giro: (1 - fr) * -0.3 + 0.012 * w, t }), [x, y] = r.cabeza, R = r.radio; polvo(c, 690, 1980, 320, fr, {}); if (g > 0.02) e.objeto(c, (c) => { for (const [a, l, d] of [[-0.95, 1, -1], [-0.4, 1.15, -1], [0.4, 1.15, 1], [0.95, 1, 1]]) { const bx = x + Math.sin(a) * R * 0.85, by = y - Math.cos(a) * R * 0.85, ex = bx + Math.sin(a) * 190 * l * g, ey = by - Math.cos(a) * 170 * l * g + 5 * w; tira(c, [bx, by, (bx + ex) / 2 + 12 * d, (by + ey) / 2, ex, ey], 24, "#8a5a34"); for (const q of [-1, 0, 1]) e.pieza(c, (h) => p.ovalo(h, ex + q * 44, ey - 12 - (q ? 0 : 28), 42 * g, 26 * g, q * 0.7 + 0.1 * Math.sin(t * 4 + a)), q ? "#5fbf5a" : "#7ddf6a"); } }); if (s > 0) { const bx = p.mezcla(1100, x + 10, s), by = p.mezcla(700, y - R - 46, s); e.objeto(c, (c) => { c.save(); c.translate(bx, by); e.pieza(c, (h) => p.ovalo(h, 0, 0, 74, 58), "#4cb8ec"); e.pieza(c, (h) => p.ovalo(h, -14, 0, 44, 24 + (s < 1 ? 26 * Math.abs(Math.sin(t * 22)) : 0), -0.3), "#2f8fcc"); e.pieza(c, (h) => p.poligono(h, [[-66, -16], [-112, 6], [-64, 16]]), "#ffb52e"); ojos(c, -22, -18, 0.5, t, { boca: null, mira: -0.6 }); c.restore(); }); } perro(c, 120, 2090, 0.66, t, { cara: g > 0.5 ? "feliz" : "enfado" }); if (t > SOSO - 0.1) letrero(c, 230, 1000, "zzz", 110, { k: p.rebota(p.rango(t, SOSO - 0.1, SOSO + 0.08)), ang: -0.06 });
  });
}
