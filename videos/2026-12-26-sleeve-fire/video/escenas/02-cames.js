// «Everything in your body says, run. Your legs already voted.» Dos piernas con cara hacen cola en la urna y votan RUN las dos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, pierna, texto, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "everything@2", DICE = f.en("says"), VOTA = f.en("voted");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DICE, 1.06], [f.en('your', 2) - 0.1, 1.03], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#cfe6ff", "#c0dcfb", 1960, "#6f8fd0"); const v = [VOTA - 0.75, VOTA - 0.15]; for (const i of [0, 1]) pierna(c, i ? 850 : 230, 2040, 0.92, t, { dir: i ? -1 : 1, alza: 60 * Math.abs(Math.sin(t * 9 + i * 1.6)), boca: "risa", mira: 0.8, cejas: 0.5 }); e.objeto(c, (c) => { e.caja(c, 350, 1560, 400, 470, 30, "#fff"); e.caja(c, 350, 1560, 400, 80, 30, "#ff5c5c"); e.caja(c, 440, 1540, 220, 30, 10, "#2b2a45"); }); texto(c, 550, 1790, "VOTE", 130, { color: "#3a68d8" }); v.forEach((T, i) => { const u = p.suaviza(p.rango(t, T - 0.35, T + 0.15)); if (u > 0 && u < 1) { c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2450); c.clip(); c.translate(p.mezcla(i ? 850 : 230, 550, u), 1250 + 420 * u * u - 160 * Math.sin(u * 3.1)); c.rotate((i ? -1 : 1) * (1 - u) * 0.8); e.objeto(c, (c) => e.caja(c, -120, -80, 240, 160, 12, "#fff6d0")); texto(c, 0, 4, "RUN", 104, { color: "#ff3b4e" }); c.restore(); } }); const n = v.filter((T) => t > T + 0.12).length; if (n) letrero(c, 540, 870, "RUN: " + n + (n > 1 ? " votes" : " vote"), 122, { fondo: "#ffd23f", k: entra(t, v[n - 1] + 0.12), ang: -0.03 }); else if (t > DICE - 0.15) letrero(c, 540, 870, "RUN! RUN! RUN!", 112, { fondo: "#ff5c5c", color: "#fff", k: entra(t, DICE - 0.15) * (1 + 0.05 * Math.sin(t * 16)), ang: 0.03 });
  });
}
