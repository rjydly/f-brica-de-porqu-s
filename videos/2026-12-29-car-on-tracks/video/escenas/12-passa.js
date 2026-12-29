// «The horn. The wind. Don't look back.» El tren pasa enorme a su lado, con el bocinazo y el viento.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, camp, trenL, sombra, rayas, letrero, TEO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", BOTZINA = f.en("horn"), VENT = f.en("wind"), ENRERE = f.en("back");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [VENT, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const s = 12 * Math.sin(t * 55); camp(c, t); c.fillStyle = "#565c86"; c.fillRect(-900, 1790, 2900, 24); trenL(c, p.mezcla(700, -4200, p.rango(t, f.desde - 0.2, FIN + 0.9)), 1800 + s * 0.4, 1.2, t * 1.6, 7); rayas(c, t, { y0: 900, y1: 2100, n: 16, dir: -1, v: 4200, color: "rgba(255,255,255,0.65)" }); sombra(c, 600, 2126, 170); gente(c, TEO, { x: 610, suelo: 2120, alto: 760, pose: "cubierto", cara: "dolor", mira: 0.8, giro: 0.05 + 0.02 * Math.sin(t * 30), t }); gente(c, PETIT, { x: 380, suelo: 2130, alto: 560, pose: "cubierto", cara: "dolor", mira: 0.8, giro: 0.06 + 0.02 * Math.sin(t * 33), t }); const n = t > f.en("don't") - 0.05; letrero(c, 540 + (n ? 0 : s), 850, n ? "DON'T LOOK BACK" : "HOOOONK", n ? 98 : 170, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? f.en("don't") : BOTZINA - 0.1), ang: -0.03 });
  });
}
