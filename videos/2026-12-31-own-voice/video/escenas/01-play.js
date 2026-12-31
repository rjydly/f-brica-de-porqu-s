// «Why do you hate your own voice in recordings? You press play, and a stranger comes out.» Nora le da al play; del móvil sale otra Nora, pequeñita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, JO, MINI, habita, ona, arcs, sombra, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ODIA = f.en("hate"), PLAY = f.en("play"), ESTRANY = f.en("stranger");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [PLAY, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habita(c, t); const n = t > ESTRANY - 0.35, m = t > PLAY - 0.4; sombra(c, 290, 2120, 180); gente(c, JO, { x: 290, suelo: 2114, alto: 960, pose: m ? "quieto" : "cabeza", cara: n ? "susto" : m ? "duda" : "dolor", mira: 0.8, giro: 0.02 * Math.sin(t * 4), t, ...(m && !n ? { manoD: [510, 1660] } : {}) }); movil(c, 745, 1650, 1.45, t, { ang: 0.05 * Math.sin(t * 2.4), dentro: (c) => { c.fillStyle = "#dff2ff"; c.fillRect(-140, -250, 280, 500); ona(c, 0, -120, 220, 120, t, { n: 12, on: m ? 1 : 0.2, col: "#ff5c8a" }); if (!n) { const k = 1 + 0.18 * p.latido(t, PLAY, 0.3); e.objeto(c, (c) => e.bola(c, 0, 80, 74 * k, "#ff3b4e")); c.fillStyle = "#fff"; p.poligono(c, [[-22, 42], [40, 80], [-22, 118]]); c.fill(); } } }); if (n) { const u = p.rebota(p.rango(t, ESTRANY - 0.35, ESTRANY)); gente(c, MINI, { x: 745, suelo: 1980, alto: 430 * Math.max(0.05, u), pose: "saluda", cara: "ahogo", t }); } else if (m) arcs(c, 610, 1480, t, { dir: -1, n: 3, pas: 50, col: "#ff5c8a" }); letrero(c, 540, 850, n ? "WHO is THAT?" : "MY voice?!", n ? 134 : 160, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? ESTRANY - 0.2 : 0.12), ang: -0.03 });
  });
}
