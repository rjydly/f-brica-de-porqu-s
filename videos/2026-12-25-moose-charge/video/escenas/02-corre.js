// «With a bear, you don’t run. With a dog, you don’t run. With a moose? Run.» Tres cartas; oso NO, perro NO; el alce, y Iris sale disparada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, copos, gente, letrero, nevado, ojos, oso, polvo, prohibido, rayos, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "with@2", OSO = f.en("bear"), PERRO = f.en("dog"), ALCE = f.en("moose"), CORRE = f.en("run", 3);
export function pinta(c, t) {
  const n = t > ALCE - 0.35, a = p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.2)), b = p.rebota(p.rango(t, PERRO - 0.4, PERRO - 0.15)), r = p.rango(t, CORRE - 0.05, f.hasta + 0.5);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.04], [ALCE - 0.35, 1], [CORRE, 1.06], [f.hasta + 0.4, 1]])(t) }, () => {
    if (!n) { rayos(c, t, "#ff8a4c", "#ff9a5f", 1300); if (a > 0.02) { oso(c, 290, 1700, 0.95 * a, t, { cara: "enfado" }); } if (b > 0.02) e.objeto(c, (c) => { c.save(); c.translate(790, 1700); c.scale(b, b); e.caja(c, -110, -260, 220, 260, 90, "#d99a5c"); for (const q of [-1, 1]) e.caja(c, q * 66 - 40, -60, 80, 62, 26, "#d99a5c"); e.bola(c, 0, -370, 146, "#d99a5c"); for (const q of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, q * 140, -360, 44, 96, q * -0.25), "#8a5a34"); e.pieza(c, (g) => p.ovalo(g, 0, -320, 76, 56), "#f3dcc0"); e.bola(c, 0, -350, 26, "#2b2a45"); ojos(c, 0, -424, 0.95, t, { boca: null, cejas: 0.9 }); c.restore(); }); for (const [x, T] of [[290, f.en("run")], [790, f.en("run", 2)]]) if (t > T - 0.25) { letrero(c, x, 1840, "don't run", 92, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, T - 0.25, T - 0.05)), ang: x < 500 ? -0.04 : 0.04 }); } return; }
    const go = t > CORRE - 0.05; nevado(c, t, { corre: go ? 1 : 0 }); sombra(c, 260, 2006, 300); alce(c, go ? 230 - 260 * r : 230, 2000, 0.82, t, { corre: go, baja: go ? 0.3 : 0, vapor: 1 }); const x = 820; sombra(c, x, 2016, 140); if (go) polvo(c, x - 90, 2010, 220, (t * 2.8) % 1, { dir: -1, color: "#fff" }); gente(c, IRIS, { x, suelo: 2010 - (go ? 30 * Math.abs(Math.sin(t * 12)) : 0), alto: 760, pose: go ? "corre" : "quieto", ritmo: 1.6, cara: go ? "grito" : "duda", mira: go ? 1 : -0.9, t }); copos(c, t, 24, go ? 700 : 60); if (go) letrero(c, 560, 850, "RUN!", 190, { fondo: "#3fbf7f", color: "#fff", k: p.rebota(p.rango(t, CORRE - 0.05, CORRE + 0.12)), ang: -0.05 });
  });
}
