// «That broom has waited its whole life for this.» La escoba, con capa al viento y rayos de sol detrás: su gran momento.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, granera, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "that@11", ESPERA = f.en("waited"), VIDA = f.en("life");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.18], [ESPERA, 1.06], [FIN + 0.4, 1.0]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t * 2, "#ffb05c", "#ff9c3c", 1500); c.fillStyle = "#ffe9a8"; p.circulo(c, 540, 1500, 460 + 14 * w); c.fill(); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[-200, 2400], [200, 2010], [420, 1960], [700, 1965], [900, 2030], [1300, 2400]], 30), "#7a5ad0")); granera(c, 540 + 10 * w, 1090 - 12 * Math.abs(w), 0.93, 0.05 * w, t, { boca: "listo", cejas: 0.7, miraY: -0.6, capa: 1 }); for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 0.7, q = 0.5 + 0.5 * Math.sin(t * 6 + i); c.fillStyle = "#fff"; p.estrella(c, 540 + Math.cos(a) * 420, 1500 + Math.sin(a) * 420, 4, 46 * q, 14 * q, 0); c.fill(); } letrero(c, 540, 850, "my moment.", 144, { k: entra(t, VIDA - 0.4), ang: -0.03 });
  });
}
