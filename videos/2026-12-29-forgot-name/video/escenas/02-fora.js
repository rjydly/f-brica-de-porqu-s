// «Hi, I'm Daniel. Great. Gone.» La etiqueta DANIEL delante de los ojos de Teo; puf.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, DANIEL, festa, etiqueta, sombra, texto, letrero, TEO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "hi@2", DANIEL2 = f.en("daniel"), BE = f.en("great"), FORA = f.en("gone");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FORA, 1.1], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); sombra(c, 540, 2126, 240); const g = t > FORA - 0.05; gente(c, TEO, { x: 540, suelo: 2120, alto: 1080, pose: "quieto", cara: g ? "ahogo" : "contento", mira: 0, miraY: g ? 0.3 : 0.5, t, manoI: [430, 1820], manoD: [650, 1820] }); if (!g) etiqueta(c, 540, 1840 + 6 * w, 0.95, "DANIEL", { k: entra(t, f.desde), ang: 0.03 * w }); else { const q = p.rango(t, FORA - 0.05, FORA + 0.7); for (let i = 0; i < 9; i++) { const a = i * 0.7, L = 260 * p.llega(q); c.fillStyle = "rgba(255,255,255," + 0.85 * (1 - q) + ")"; p.circulo(c, 540 + L * Math.cos(a), 1840 + L * 0.7 * Math.sin(a), 90 * (1 - q * 0.5)); c.fill(); } "DANIEL".split("").forEach((l, i) => { if (q < 1) texto(c, 540 + (i - 2.5) * (60 + 110 * q), 1850 - 260 * q + (i % 2) * 90 * q, l, 120 * (1 - 0.5 * q), { color: "#ffd23f", contorno: "#1f1b3d", ang: (i - 2.5) * q }); }); } letrero(c, 540, 850, g ? "GONE" : t > BE - 0.1 ? "great!" : "Hi, I'm DANIEL", g ? 190 : t > BE - 0.1 ? 150 : 118, { fondo: g ? "#ff3b4e" : "#fff", color: g ? "#fff" : undefined, k: entra(t, g ? FORA : t > BE - 0.1 ? BE : DANIEL2 - 0.3), ang: g ? 0.04 : -0.03 });
  });
}
