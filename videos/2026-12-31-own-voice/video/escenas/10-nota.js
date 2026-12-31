// «Most of them never noticed. And they gave their own voice a really good score.» Nora no la reconoce y levanta un cartel con muy buena nota.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, arcs, auric, sombra, texto, confeti, letrero, TEO, BRUNO } from "../comun.js";
const f = voz.frase(10);
export const empieza = "most@10", MAI = f.en("never"), NOTA = f.en("score");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NOTA - 0.4, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; fondo(c, "#8fc3e8", "#86bae0", 2060, "#5f93bd"); if (!n) { [[TEO, 190, 860], [JO, 540, 920], [BRUNO, 890, 860]].forEach(([Q, x, H], i) => { sombra(c, x, 2126, 150); const h = gente(c, Q, { x, suelo: 2120, alto: H, pose: i === 1 ? "piensa" : "quieto", cara: "duda", mira: 0.7 * Math.sin(t * 2.4 + i * 2), t: t + i }); auric(c, h, ["#2fae6b", "#ff5c8a", "#ffd23f"][i]); const k = entra(t, MAI - 0.3 + i * 0.1); texto(c, x + 10, 1090 + 14 * Math.sin(t * 4 + i), "?", 200 * k, { color: "#fff", contorno: "#1f1b3d", ang: 0.1 * Math.sin(t * 3 + i) }); }); letrero(c, 540, 850, "NO idea", 180, { fondo: "#fff", k: entra(t, MAI - 0.15), ang: -0.03 }); return; } const q = t > NOTA - 0.35, y = p.mezcla(2000, 1600, p.llega(p.rango(t, NOTA - 0.4, NOTA - 0.1))); sombra(c, 330, 2126, 180); const h = gente(c, JO, { x: 330, suelo: 2120, alto: 960, pose: "quieto", cara: q ? "feliz" : "contento", mira: 0.5, t, manoD: [550, q ? 1660 : 1780] }); auric(c, h); e.objeto(c, (c) => { e.caja(c, 746, y - 20, 28, 480, 8, "#a8703c"); e.bola(c, 760, y - 130, 220, "#fff"); }); texto(c, 760, y - 122, "9/10", 160, { color: "#2fae6b" }); if (q) { arcs(c, 760, y - 130, t, { r0: 240, pas: 26, n: 2, col: "#ffd23f", ob: 0.9 }); confeti(c, 760, 1200, t, NOTA - 0.2, { n: 26 }); } letrero(c, 540, 850, "ooh, NICE voice", 116, { fondo: "#8fe05c", k: entra(t, NOTA - 0.35), ang: 0.03 });
  });
}
