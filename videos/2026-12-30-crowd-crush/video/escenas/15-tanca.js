// «And stay away from the fence. And the walls. A wall doesn't move.» La valla, a un lado, tachada: no cede.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, concert, espatlles, letrero, prohibido } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", TANCA = f.en("fence"), PARETS = f.en("walls"), MOU = f.en("move");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    concert(c, t); espatlles(c, t, 1430, 0.7, 26 * Math.sin(t * 2.6), 9); const s = 26 * Math.sin(t * 2.6), n = t > f.en("a", 1) - 0.05 && t > PARETS + 0.2; e.objeto(c, (c) => { for (let i = 0; i < 8; i++) e.caja(c, 60 + i * 140, 1560, 24, 520, 8, "#c9cfe0"); e.caja(c, -60, 1530, 1200, 44, 14, "#c9cfe0"); e.caja(c, -60, 2050, 1200, 44, 14, "#c9cfe0"); }); if (n) { const k = entra(t, PARETS + 0.2); c.save(); c.translate(540, 1800); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -330, -300, 660, 560, 16, "#c96a4a")); c.fillStyle = "#e8a88a"; for (let j = 0; j < 6; j++) for (let i = -2; i < 3; i++) { const X = i * 150 - 40 + (j % 2) * 70; c.fillRect(Math.max(-318, X), -284 + j * 92, Math.min(130, 318 - Math.max(-318, X)), 74); } ojos(c, 0, -60, 1.25, t, { boca: "raya", mira: Math.sin(t * 2) }); c.restore(); } else { prohibido(c, 540, 1760, 300, entra(t, TANCA - 0.1)); } letrero(c, 540, 850, n ? "it WON'T move" : "NOT the fence", n ? 126 : 122, { fondo: n ? "#fff" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? PARETS + 0.3 : TANCA - 0.15), ang: n ? 0.03 : -0.03 });
  });
}
