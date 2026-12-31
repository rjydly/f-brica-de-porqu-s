// «Once through the air. Like everybody else.» La onda va por el aire hasta el oído, como a todos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, arcs, sombra, letrero, TEO, LOLA } from "../comun.js";
const f = voz.frase(4);
export const empieza = "once@4", AIRE = f.en("air"), TOTS = f.en("everybody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#8fd0f0"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#6fc46a"; c.fillRect(-900, 2010, 2900, 1200); for (let i = 0; i < 4; i++) { const X = ((i * 420 + t * 30) % 1700) - 260; c.fillStyle = "rgba(255,255,255,0.7)"; for (const [q, w, R] of [[0, 0, 54], [66, -24, 66], [136, 0, 50]]) { p.circulo(c, X + q, 1090 + (i % 2) * 90 + w, R); c.fill(); } } const n = t > TOTS - 0.2; sombra(c, 210, 2120, 150); const h = gente(c, JO, { x: 210, suelo: 2114, alto: 900, pose: "quieto", cara: "contento", habla: true, mira: 0.8, t }); arcs(c, h.cabeza[0] + 120, h.cabeza[1] + 40, t, { col: "#ffd23f", n: 4, pas: 60, r0: 40, w: 22, ob: 0.55 }); [[TEO, 690, 860, 0], [LOLA, 930, 840, 0.12]].forEach(([Q, x, H, d], i) => { const u = p.llega(p.rango(t, (i ? TOTS - 0.2 : f.desde - 0.2) + d, (i ? TOTS + 0.1 : f.desde + 0.15) + d)), X = p.mezcla(1300, x, u); sombra(c, X, 2126, 140); gente(c, Q, { x: X, suelo: 2120, alto: H, pose: "quieto", cara: "contento", mira: -0.8, t: t + i }); }); letrero(c, 540, 850, n ? "like EVERYBODY" : "1: the AIR", n ? 104 : 160, { fondo: n ? "#fff" : "#8fe05c", k: entra(t, n ? TOTS - 0.15 : AIRE - 0.2), ang: 0.03 });
  });
}
