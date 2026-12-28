// «You're looking for one tiny dot, looking at you.» En la oscuridad total, un punto brilla y te mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, rellotge, lluor, fosc, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "you're@5", PUNT = f.en("dot"), MIRA = f.en("looking");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#14123a"; c.fillRect(-900, -900, 2900, 3800); const m = t > f.en("looking", 2) - 0.1; c.fillStyle = "#1d1a4b"; for (let i = 0; i < 9; i++) c.fillRect(i * 150 - 60, -900, 75, 3800); c.fillStyle = "#0e0c2b"; c.fillRect(-900, 1960, 2900, 1300); e.objeto(c, (c) => { e.caja(c, 60, 1690, 900, 420, 26, "#5a4a78"); e.bola(c, 510, 1880, 30, "#8a7440"); }); rellotge(c, 460, 1690, 2, t, 0); fosc(c, 0, 0, 0, 0.42); lluor(c, 696, 1522, (m ? 0.95 : 0.55) * entra(t, PUNT - 0.2) + 0.15, t); if (m) { const k = entra(t, f.en("looking", 2) - 0.1); c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; c.setLineDash([40, 26]); c.lineDashOffset = -t * 80; p.circulo(c, 696, 1522, 190 * k); c.stroke(); c.setLineDash([]); } letrero(c, 540, 850, m ? "looking at YOU" : "1 tiny dot", m ? 100 : 136, { fondo: m ? "#ff3b4e" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? f.en("looking", 2) - 0.1 : PUNT - 0.2), ang: -0.03 });
  });
}
