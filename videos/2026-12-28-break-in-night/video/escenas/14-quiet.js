// «The steps stop. It goes quiet. Don't open. Quiet doesn't mean gone.» La luz de debajo de la puerta se apaga; Teo se tapa la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, porta, sombra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "the@14", PAREN = f.en("stop"), CALLA = f.en("quiet"), NO = f.en("don't"), QUIET = f.en("quiet");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CALLA, 1.05], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const l = 1 - p.rango(t, CALLA - 0.1, CALLA + 0.3), n = t > NO - 0.1; c.fillStyle = "#1d1c45"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#16153a"; c.fillRect(-900, 1860, 2900, 1400); c.save(); c.translate(360, 0); porta(c, 400, 1860, { clau: 1, llum: l }); if (l > 0) for (const q of [-1, 1]) { c.fillStyle = "#12112f"; c.fillRect(400 + q * 74 - 44, 1842, 88, 24); } c.restore(); sombra(c, 280, 2056, 190); gente(c, TEOP, { x: 280, suelo: 2050, alto: 1060, pose: "boca", cara: "susto", mira: 0.8, giro: 0.012 * Math.sin(t * 22), t }); const g = t > f.en("quiet", 2) - 0.05; letrero(c, 540, 850, g ? "quiet ≠ gone".replace("≠", "is not") : n ? "DON'T OPEN" : "...", g ? 104 : n ? 132 : 150, { fondo: n && !g ? "#ff3b4e" : g ? "#ffd23f" : "#fff", color: n && !g ? "#fff" : undefined, k: entra(t, g ? f.en("quiet", 2) : n ? NO - 0.1 : CALLA - 0.1), ang: -0.03 });
  });
}
