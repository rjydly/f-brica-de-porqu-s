// «Then wiggle your legs. Tiny, slow moves.» Bajo la arena, las dos botas se menean despacito y los granos se ríen de las cosquillas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bota, dentroDeArena, granito, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "then@11", MENEA = f.en("wiggle"), LENTO = f.en("slow");
export function pinta(c, t) {
  const m = Math.sin(t * 5), k = t > LENTO - 0.05 ? p.rebota(p.rango(t, LENTO - 0.05, LENTO + 0.15)) : 0;
  p.pantalla(c, { x: 540, y: 1120, zoom: p.recorrido([[f.desde, 1.14], [MENEA, 1.04], [f.hasta + 0.5, 1.14]])(t) }, () => {
    dentroDeArena(c, t); bota(c, 300, 1260 + 14 * m, 0.92, t, { pierna: 1100, ang: 0.13 * m, cara: "feliz" }); bota(c, 690, 1260 - 14 * m, 0.92, t, { pierna: 1100, ang: -0.13 * m, cara: "feliz" }); e.objeto(c, (c) => { for (let i = 0; i < 18; i++) { const x = 60 + (i % 6) * 195 + (Math.floor(i / 6) % 2) * 90, y = 1540 + Math.floor(i / 6) * 160, r = 74; granito(c, x + 14 * Math.sin(t * 5 + i), y - 20 * Math.abs(Math.sin(t * 7 + i * 1.7)), r, t, i, { ang: 0.22 * Math.sin(t * 9 + i) }); } for (const [x, y, i] of [[80, 1180, 1], [520, 1120, 2], [1010, 1200, 3], [500, 1370, 0]]) granito(c, x + 14 * Math.sin(t * 5 + i), y + 12 * Math.cos(t * 6 + i), 66, t, i, { ang: 0.25 * Math.sin(t * 9 + i) }); }); for (let i = 0; i < 5; i++) { const q = (t * 0.9 + i / 5) % 1; texto(c, 130 + i * 205, 1480 - 260 * q, "HA", 62, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.2 * Math.sin(i * 3) }); } if (k > 0) texto(c, 540, 760, "slooow", 170, { color: "#7dffb0", contorno: "#1f1b3d", k, ang: 0.05 * m });
  });
}
