// «Run uphill. A hundred feet up. Or a mile inland.» Iris corre monte arriba; el cartel de 100 ft a un lado; al otro, una flecha de 1 mile tierra adentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, letrero, ola, polvo, rayas, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "run@8", CIEN = f.en("hundred"), MILLA = f.en("mile");
export function pinta(c, t) {
  const u = p.rango(t, f.desde, CIEN + 0.4), n = t > MILLA - 0.45, w = Math.sin(t * 6), x = p.mezcla(200, 640, u), y = 2050 - (x - 100) * 0.62;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [CIEN, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 3; i++) { p.nube(c, ((i * 460 + t * 50) % 1500) - 200, 700 + i * 90, 200, 74); c.fill(); } e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-400, 2360); g.lineTo(1500, 1180); g.lineTo(1500, 3000); g.lineTo(-400, 3000); g.closePath(); }, "#6fbf5a")); c.fillStyle = "#5aa848"; for (let i = 0; i < 12; i++) { const X = ((i * 190 - t * 260) % 1700 + 1700) % 1700 - 300, Y = 2050 - (X - 100) * 0.62 + 120 + (i % 3) * 110; p.ovalo(c, X, Y, 46, 12, -0.5); c.fill(); } e.objeto(c, (c) => { for (const [q, h] of [[860, 0], [1010, 60]]) { e.caja(c, q - 14, 1430 - h, 28, 160, 6, "#8a5a34"); e.pieza(c, (g) => p.poligonoRedondo(g, [[q - 90, 1450 - h], [q, 1230 - h], [q + 90, 1450 - h]], 14), "#2f9e6a"); } }); const b = 34 * Math.abs(Math.sin(t * 11)); polvo(c, x - 110, y, 190, (t * 2.6) % 1, { dir: -1 }); gente(c, IRIS, { x, suelo: y - b, alto: 760, pose: "corre", ritmo: 1.4, cara: "ahogo", mira: 1, giro: 0.12, t }); if (t > CIEN - 0.15) letrero(c, 300, 960, "100 ft up", 106, { fondo: "#ffe04a", color: "#1f1b3d", k: p.rebota(p.rango(t, CIEN - 0.15, CIEN + 0.05)), ang: -0.06 }); if (n) letrero(c, 640, 1880, "or 1 mile inland", 84, { fondo: "#fff", color: "#ff3b4e", k: p.rebota(p.rango(t, MILLA - 0.45, MILLA - 0.25)), ang: 0.04 + 0.02 * w }); ola(c, -40, 2190, 0.42, t, { mira: 1, boca: "o" });
  });
}
