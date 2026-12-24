// «The Pentagon has a real plan for a zombie apocalypse.» Sala de guerra con la sirena girando; el general estampa en la mesa una carpeta con un zombi en la portada, y todo salta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { OFICIALES, carpeta, estallido, general, mesa, polvo, sala, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PLANTA = f.en("real"), ZOMBI = f.en("zombie");
export function pinta(c, t) {
  const T = PLANTA, u = p.rango(t, T - 0.22, T), ya = t > T, [a, b] = tiembla(t, T, 0.45, 40), bota = 90 * Math.max(0, Math.sin(Math.PI * p.rango(t, T, T + 0.35))), w = Math.sin(t * 9), cx = 540, cy = ya ? 1400 : p.recorrido([[0, 1370], [T - 0.55, 1350], [T - 0.24, 1010], [T - 0.18, 1000], [T, 1400]])(t);
  p.pantalla(c, { x: 540 + a, y: p.recorrido([[0, 1040], [T, 1080], [ZOMBI, 1200], [f.hasta + 0.5, 1220]])(t) + b, zoom: p.recorrido([[0, 1.12], [T, 1.02], [ZOMBI, 1.28], [f.hasta + 0.5, 1.42]])(t) }, () => {
    sala(c, t); [[130, 0], [950, 1]].forEach(([x, i]) => e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1780 - (ya ? bota : 0), alto: 760, quien: OFICIALES[i], pose: ya ? "arriba" : "quieto", cara: ya ? "susto" : "preocupado", mira: i ? -1 : 1, giro: 0.04 * w, t: t + i })));
    general(c, { x: 540, suelo: 1830 - (t < T - 0.25 ? 10 * Math.abs(w) : 0), alto: 960, pose: "quieto", cara: ya ? "enfado" : "grito", t, giro: 0.03 * w, manoI: [cx - 170, ya ? 1480 : cy + 40], manoD: [cx + 170, ya ? 1480 : cy + 40] }); mesa(c); [[120, "#ff5c5c"], [960, "#4cc9f0"]].forEach(([x, q]) => e.objeto(c, (c) => { c.save(); c.translate(x, 1520 - bota); c.rotate(bota * 0.004); e.caja(c, -44, -60, 88, 100, 14, q); c.restore(); })); carpeta(c, cx, cy - bota * 0.25, 0.62 + 0.06 * p.latido(t, ZOMBI + 0.08, 0.25), t, { ang: ya ? -0.04 : 0.1 * w }); for (const d of [-1, 1]) polvo(c, 540 + d * 180, 1570, 230, p.rango(t, T, T + 0.5), { dir: d }); estallido(c, 540, 1420, 480, p.rango(t, T, T + 0.2), "#ffffff");
  });
}
