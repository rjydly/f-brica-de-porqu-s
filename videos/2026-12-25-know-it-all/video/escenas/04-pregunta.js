// «Just smile. And ask: oh, interesting. How does that work?» Lola, dulcísima, parpadea; la pregunta sale con patitas y va andando hasta Bruno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, LOLA, bocadillo, gente, letrero, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "just@4", OH = f.en("interesting"), COMO = f.en("how"), FIN = f.en("work");
export function pinta(c, t) {
  const n = t > COMO - 0.3, u = p.rango(t, COMO, FIN + 0.2), w = Math.sin(t * 6), z = p.suaviza(p.rango(t, COMO - 0.4, COMO));
  p.pantalla(c, { x: p.mezcla(400, 540, z), y: 1150, zoom: p.recorrido([[f.desde, 1.14], [OH, 1.2], [COMO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#ff86b0", "#ff96bb", 1250); if (z > 0) { const x = p.mezcla(1400, 860, z); sombra(c, x, 2026, 170); gente(c, LISTO, { x, suelo: 2020, alto: 900, pose: "jarras", cara: u > 0.7 ? "susto" : "listo", mira: -1, giro: 0.03 * w, t }); } const x = p.mezcla(400, 230, z); sombra(c, x, 2026, 180); gente(c, LOLA, { x, suelo: 2020, alto: p.mezcla(1060, 920, z), pose: n ? "jarras" : "boca", cara: "contento", mira: n ? 1 : 0.4, giro: 0.08 * Math.sin(t * 4), t }); if (!n) for (let i = 0; i < 5; i++) { const k = Math.max(0, Math.sin(t * 5 + i * 1.4)); c.save(); c.translate(170 + i * 120, 960 + (i % 2) * 90); c.scale(k, k); c.fillStyle = "#fff"; c.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 11 : 40; c[j ? "lineTo" : "moveTo"](r * Math.cos((j * Math.PI) / 4), r * Math.sin((j * Math.PI) / 4)); } c.fill(); c.restore(); } if (n) { const X = p.mezcla(400, 560, u), Y = 860 - 20 * Math.abs(Math.sin(t * 11)), k = p.rebota(p.rango(t, COMO - 0.3, COMO - 0.1)); e.objeto(c, (c) => { for (const q of [-1, 1]) { const s = 24 * Math.sin(t * 14 + (q > 0 ? 3.1 : 0)); tira(c, [X + q * 90, Y + 60, X + q * 92, Y + 160, X + q * 95 + s, Y + 240], 24, "#1f1b3d"); e.caja(c, X + q * 95 + s - 26, Y + 230, 74, 34, 16, "#ff3b4e"); } }); letrero(c, X, Y, "HOW?", 160, { fondo: "#ffe04a", color: "#1f1b3d", k, ang: 0.06 * Math.sin(t * 11) }); }
  });
}
