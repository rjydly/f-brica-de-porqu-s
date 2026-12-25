// «Then they let them sleep. And played it again.» Bruno duerme en una cama de laboratorio; el altavoz, a su lado, abre un ojo y sonríe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, altavoz, cama, letrero, nit, nota, ronca, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "then@7", DUERME = f.en("sleep"), OTRA = f.en("again");
export function pinta(c, t) {
  const g = t > f.en("played") - 0.15, d = p.rango(t, f.en("and") - 0.2, f.en("and") + 0.1);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [DUERME, 1], [OTRA, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (d < 0.5) nit(c, t); else nit(c, t, { a: "#9ad4f0", b: "#90cae8", s: "#6a9ac8", dia: 1 }); cama(c, { ...BRUNO, ropa: "#8fb4ff", franja: "#fff" }, t, { x: 380, s: 0.95, y: 60, cara: g ? "susto" : "dormido", mira: g ? 0.9 : 0 }); if (!g) ronca(c, 520, 1390, t, texto); altavoz(c, 880, 2010, 0.95, t, { suena: g ? 1 : 0, mira: -0.8, cejas: g ? 0.7 : 0, cierra: d < 0.2 ? 1 : 0 }); if (g) { for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; c.globalAlpha = 1 - q; nota(c, 850 - 100 * i, 1480 - 260 * q, 0.8, "#ff5c5c", 0.4 * Math.sin(t * 9 + i)); } c.globalAlpha = 1; letrero(c, 540, 870, "good morning!", 106, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.en("played") - 0.15, f.en("played") + 0.05)), ang: -0.03 }); }
  });
}
