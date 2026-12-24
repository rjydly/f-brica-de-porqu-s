// «Nobody gets nervous for the zombies.» El zombi, ofendido, levanta la mano y agita un cartel: HELLO?; por delante pasa la gente mirando el móvil, sin verlo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, NORA, TEO, calle, sombra, texto, zombi } from "../comun.js";
const f = voz.frase(14);
export const empieza = "nobody@14", ZOMBIS_ = f.en("zombies");
export function pinta(c, t) {
  const w = Math.sin(t * 9), k = p.rebota(p.rango(t, f.desde + 0.25, f.desde + 0.45));
  p.pantalla(c, { x: 540, y: 1090, zoom: p.recorrido([[f.desde, 1.04], [ZOMBIS_, 1.14], [f.hasta + 0.5, 1.26]])(t) }, () => {
    calle(c, t); [[NORA, -1, 0.1], [TEO, 1, 0.55]].forEach(([q, d, o], i) => { const u = (((t - f.desde) * 0.42 + o) % 1), x = d > 0 ? -200 + 1500 * u : 1300 - 1500 * u; e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1680, alto: 660, quien: q, pose: "camina", cara: "normal", mira: d, miraY: 0.6, t: t + i, manoD: [x + d * 90, 1420] }); e.caja(c, r.manoD[0] - 24, r.manoD[1] - 66, 48, 84, 10, "#2b2a45", { grosor: 6 }); }); }); sombra(c, 540, 1866, 190); const r = zombi(c, 0, { x: 540, suelo: 1860, alto: 920, t, cara: t > ZOMBIS_ ? "triste" : "enfado", mira: Math.sin(t * 4), brazos: 0, manoD: [700, 1190 + 30 * w], manoI: [390, 1580] }); e.objeto(c, (c) => { const [X, Y] = r.manoD; c.save(); c.translate(X, Y); c.rotate(0.08 + 0.12 * w); c.scale(k, k); e.caja(c, -12, -190, 24, 210, 8, "#a86c36"); e.caja(c, -190, -340, 380, 170, 20, "#fffdf2"); texto(c, 0, -252, "HELLO?", 96, { color: "#1f1b3d" }); c.restore(); });
    [[BRUNO, 1, 0.75], [IRIS, -1, 0.35]].forEach(([q, d, o], i) => { const u = (((t - f.desde) * 0.5 + o) % 1), x = d > 0 ? -250 + 1600 * u : 1350 - 1600 * u; e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 2080, alto: 760, quien: q, pose: "camina", cara: "contento", mira: d, miraY: 0.6, t: t + i, manoD: [x + d * 100, 1790] }); e.caja(c, r.manoD[0] - 28, r.manoD[1] - 76, 56, 96, 10, "#2b2a45", { grosor: 6 }); }); });
  });
}
