// «You don't know who's down there. Or how many.» La escalera a oscuras: abajo, una silueta con linterna; luego, dos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, silueta, feix, escala, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "you@3", QUI = f.en("who's"), QUANTS = f.en("many");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [QUI, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    escala(c); const n = t > f.en("or") - 0.05, a = -0.25 + 0.25 * Math.sin(t * 1.8); if (n) { const u = entra(t, f.en("or"), 0.3); silueta(c, 420, 2120, 660 * u, "#141233"); feix(c, 500, 1830, -0.8 + 0.1 * w, 560, 0.3); } silueta(c, 170 + 12 * Math.sin(t * 2), 2130, 740); feix(c, 260, 1800, a, 820, 0.42); for (const x of n ? [170, 420] : [170]) texto(c, x + 8 * w, x < 300 ? 1480 : 1545, "?", 150, { color: "#ffd23f", contorno: "#12112f" }); gente(c, TEOP, { x: 960, suelo: 1364, alto: 600, pose: "agachado", cara: "susto", mira: -0.9, miraY: 0.6, t }); letrero(c, 400, 850, n ? "how many?" : "who's there?", 104, { fondo: "#fff", k: entra(t, n ? QUANTS - 0.3 : QUI - 0.1), ang: -0.03 });
  });
}
