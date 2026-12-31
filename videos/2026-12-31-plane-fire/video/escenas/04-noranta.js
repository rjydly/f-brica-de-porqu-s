// «Ninety seconds. That's the test every big plane has to pass. Everybody out.» Un cronómetro de 90 segundos; la gente sale del avión.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PASSA, nit, avio, texto, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "ninety@4", NORANTA = f.en("Ninety"), TEST = f.en("test"), TOTS = f.en("everybody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TOTS - 0.15; nit(c, t); if (!n) { const s = 1 + 0.03 * p.latido(t, NORANTA, 0.3), v = Math.max(0, t - TEST + 0.4) * 24, num = Math.max(0, Math.round(90 - v)); c.save(); c.translate(540, 1530); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -50, -500, 100, 100, 20, "#8d95b3"); e.bola(c, 0, 0, 420, "#ff5c5c"); e.bola(c, 0, 0, 350, "#fff"); }); c.fillStyle = "#ffd23f"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 330, -1.571, -1.571 + 6.283 * num / 90); c.closePath(); c.fill(); texto(c, 0, 10, String(num), 330, { contorno: "#fff" }); c.restore(); } else { avio(c, 480, 1430, 0.8, t, { foc: 0, tobogan: 1 }); for (let i = 0; i < 12; i++) { const q = (t - TOTS) * 1.1 + 0.9 - i * 0.13, d = i % 2 ? 1 : -1; if (q < 0) continue; const a = p.rango(q, 0, 0.5), z = Math.max(0, q - 0.5), x0 = d > 0 ? 720 : 190, X = x0 + d * 120 * a + d * 30 * z, Y = 1450 + 230 * a + 210 * Math.min(1.6, z); if (z > 1.8) continue; gente(c, PASSA[i % 5], { x: X, suelo: Y, alto: 250 + 150 * Math.min(1.6, z), pose: a < 1 ? "arriba" : "corre", cara: "susto", mira: d * 0.7, t: t + i }); } } letrero(c, 540, 850, n ? "EVERYBODY out" : t > TEST - 0.2 ? "the TEST" : "90 SECONDS", n ? 120 : t > TEST - 0.2 ? 160 : 140, { fondo: n ? "#8fe05c" : "#ffd23f", k: entra(t, n ? TOTS - 0.1 : t > TEST - 0.2 ? TEST - 0.2 : NORANTA + 0.02), ang: -0.03 });
  });
}
