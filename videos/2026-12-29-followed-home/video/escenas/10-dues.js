// «You need two things. Light. And people.» Una bombilla se enciende; aparece un grupo de gente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, sombra, letrero, NORA, TEO, IRIS, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", DUES = f.en("two"), LLUM = f.en("light"), GENT = f.en("people");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GENT, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t > LLUM - 0.1, b = t > GENT - 0.15; c.fillStyle = a ? "#3a3f9a" : "#24235a"; c.fillRect(-900, -900, 2900, 3800); if (a) { const g = 1 + 0.05 * w; for (const R of [620, 420]) { c.fillStyle = "rgba(255,226,120,0.16)"; p.circulo(c, 540, 1240, R * g); c.fill(); } } if (!b) { const k = t > LLUM - 0.1; sombra(c, 540, 2066, 170); gente(c, NORA, { x: 540, suelo: 2060, alto: 640, pose: "quieto", cara: k ? "contento" : "preocupado", mira: 0, miraY: -0.9, t }); } tira(c, [540, 900, 540, 1080], 14, "#12112f"); c.save(); c.translate(540, 1080); c.rotate(0.05 * w); e.objeto(c, (c) => { e.bola(c, 0, 190, 150, a ? "#ffe27a" : "#6a67a0"); e.caja(c, -62, 0, 124, 90, 16, "#8d95b3"); }); c.restore(); if (b) { const k = entra(t, GENT - 0.15); [[IRIS, 170], [TEO, 420], [LOLA, 670], [SAMIR, 915]].forEach(([Q, x], i) => { const y = 2060 + 500 * (1 - Math.min(1, k)); sombra(c, x, y + 6, 120); gente(c, Q, { x, suelo: y - 10 * Math.abs(Math.sin(t * 5 + i)), alto: 640, pose: i % 2 ? "saluda" : "jarras", cara: "contento", t: t + i }); }); } letrero(c, 540, 850, b ? "PEOPLE" : a ? "LIGHT" : "2 things", 156, { fondo: b ? "#8fe05c" : a ? "#ffd23f" : "#fff", k: entra(t, b ? GENT - 0.1 : a ? LLUM - 0.05 : DUES - 0.1), ang: b ? 0.03 : -0.03 });
  });
}
