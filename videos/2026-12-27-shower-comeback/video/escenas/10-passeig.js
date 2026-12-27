// «Your mind goes for a walk. And it comes back with the perfect line.» El cerebro pasea como un perro, con correa, y vuelve con la frase perfecta en la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, cerebro, BRB, potes, sombra, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "your@10", PASSEIG = f.en("walk"), TORNA = f.en("comes"), PERFECTA = f.en("perfect");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [PASSEIG, 1.05], [TORNA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TORNA - 0.1; c.fillStyle = "#a9dcf7"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 5; i++) { const X = ((i * 420 - (n ? -1 : 1) * t * 230) % 2100 + 2100) % 2100 - 500; e.objeto(c, (c) => { e.caja(c, X - 24, 1560, 48, 260, 14, "#a8613a"); e.bola(c, X, 1480, 150, "#5ab87a"); }); } c.fillStyle = "#8fe0a0"; c.fillRect(-900, 1800, 2900, 1200); c.fillStyle = "#ffe6bf"; c.fillRect(-900, 1920, 2900, 190); const b = 18 * Math.abs(Math.sin(t * 10)), X = n ? 640 : 700; if (!n) { sombra(c, 260, 2046, 160); gente(c, BRB, { x: 260, suelo: 2040, alto: 900, pose: "camina", cara: "contento", mira: 0.8, t, manoD: [430, 1640] }); tira(c, [430, 1640, 520, 1760, X - 200, 1760 - b], 14, "#ff3b4e"); } sombra(c, X, 2046, 200); potes(c, X, 2040, 1.15, t, 10); tira(c, [X + (n ? 200 : -200), 1770 - b, X + (n ? 290 : -290), 1720 - b, X + (n ? 280 : -280) + 50 * Math.sin(t * 20), 1620 - b], 30, "#ff9db8"); cerebro(c, X, 1790 - b, 200, t, { boca: n ? "raya" : "risa", mira: n ? -0.6 : 0.8 }); if (n) letrero(c, X - 90, 1900 - b, "the PERFECT line", 78, { fondo: "#ffe04a", ang: -0.05 + 0.04 * w }); letrero(c, 540, 850, n ? "good boy!!" : "la la la", 132, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? PERFECTA - 0.2 : PASSEIG - 0.3), ang: 0.03 });
  });
}
