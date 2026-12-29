// «Outside, the footsteps stop. And they walk away.» Por la ventana: la silueta se para, da media vuelta y se va.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, silueta, CUINER, AVIA, SEU, fanal, dins, finestra, sombra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "outside@14", FORA = f.en("outside"), ATURA = f.en("stop"), MARXA = f.en("away");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ATURA, 1.06], [FIN + 0.4, 1.0]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t); finestra(c, 130, 960, 820, 860); c.save(); c.beginPath(); c.rect(130, 960, 820, 860); c.clip(); fanal(c, 760, 1800, t); const q = p.rango(t, f.en("and") - 0.05, FIN + 0.3), x = p.mezcla(620, 60, q * q); silueta(c, x + (q > 0 ? 0 : 12 * Math.sin(t * 40) * p.latido(t, ATURA, 0.4)), 1800 - (q > 0 ? 10 * Math.abs(Math.sin(t * 7)) : 0), p.mezcla(720, 470, q), SEU); if (q <= 0) for (const X of [588, 660]) { c.fillStyle = "#fff"; p.circulo(c, X, 1240, 20); c.fill(); c.fillStyle = "#12112f"; p.circulo(c, X, 1244, 9); c.fill(); } c.restore(); e.objeto(c, (c) => { e.caja(c, 520, 960, 40, 860, 6, "#8a5a44"); }); sombra(c, 900, 2090, 130); gente(c, AVIA, { x: 900, suelo: 2080, alto: 640, pose: "jarras", cara: "enfado", mira: -0.95, t }); gente(c, CUINER, { x: 170, suelo: 2080, alto: 660, pose: "jarras", cara: "enfado", mira: 0.8, t }); letrero(c, 540, 850, q > 0 ? "and GONE" : "the steps STOP", q > 0 ? 146 : 112, { fondo: q > 0 ? "#8fe05c" : "#fff", k: entra(t, q > 0 ? MARXA - 0.2 : ATURA - 0.2), ang: -0.03 });
  });
}
