// «You think it’s hot in summer because we get close. Everybody does. It makes sense. And it’s wrong.» La Tierra se arrima al Sol como a una hoguera, con una nube de malvavisco; todos asienten; ¡meec!, cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, TEO, espacio, gente, letrero, prohibido, sol, tierra, tiembla, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you@4", CERCA = f.en("close"), TODOS = f.en("everybody"), MAL = f.en("wrong");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.2, CERCA)), a = p.llega(p.rango(t, TODOS - 0.15, TODOS + 0.2)), [dx, dy] = tiembla(t, MAL, 0.35, 26), s = Math.sin(t * 7), m = t > MAL - 0.1;
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[f.desde, 1], [CERCA, 1.08], [TODOS, 1], [MAL, 1.1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    espacio(c, t); const y = p.mezcla(1400, 1230, a); sol(c, 250, y, 230, t, { mira: 0.8, boca: m ? "o" : "feliz", brazoI: null, brazoD: null }); const x = p.mezcla(1000, 760, u); c.save(); tierra(c, x, y, 170, t, { ang: 0, mira: -0.8, boca: m ? "mal" : "risa" }); tira(c, [x - 150, y + 60, x - 300, y + 10 + 12 * s], 14, "#8a5a34"); e.objeto(c, (c) => e.caja(c, x - 344, y - 28 + 12 * s, 76, 64, 22, u > 0.8 ? "#e8b070" : "#fff")); c.restore(); if (a > 0) [[NORA, 200], [TEO, 540], [BRUNO, 880]].forEach(([q, X], i) => gente(c, q, { x: X, suelo: p.mezcla(2900, 2150, a) + 14 * Math.sin(t * 9 + i), alto: 660, pose: m ? "cabeza" : "piensa", cara: m ? "susto" : "contento", mira: i === 1 ? 0 : i ? -0.6 : 0.6, t })); if (t > f.en("sense") - 0.2 && !m) letrero(c, 540, 850, "makes sense", 120, { fondo: "#8fe05c", k: p.rebota(p.rango(t, f.en("sense") - 0.2, f.en("sense"))), ang: 0.03 }); prohibido(c, 540, 1230, 320, m ? p.rebota(p.rango(t, MAL - 0.1, MAL + 0.08)) : 0);
  });
}
