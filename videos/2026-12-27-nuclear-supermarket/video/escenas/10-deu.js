// «You have ten minutes or more before it lands. And the first hours are the worst.» Un reloj nervioso con diez minutos; los granos bajan en paracaídas; luego, unas barras que encogen.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, rayos, entra, gra, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", DEU = f.en("ten"), CAU = f.en("lands"), PITJOR = f.en("worst");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DEU, 1.04], [f.en('and'), 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { rayos(c, t, "#8fd3f5", "#84caee", 1550); const b = 14 * Math.abs(Math.sin(t * 8)); for (const [x, d] of [[130, 0], [950, 0.5]]) gra(c, x + 20 * Math.sin(t * 2 + d), 1200 + ((t - f.desde) * 190 + d * 500) % 900, 74, t + d, { para: 1 }); sombra(c, 540, 1990, 250); e.objeto(c, (c) => { for (const q of [-1, 1]) { e.bola(c, 540 + q * 170, 1240 - b, 86, "#ffd23f"); e.caja(c, 540 + q * 150 - 26, 1850 - b, 52, 130, 20, "#ff5c5c"); } e.bola(c, 540, 1560 - b, 330, "#ff5c5c"); e.bola(c, 540, 1560 - b, 268, "#fff"); }); c.fillStyle = "rgba(143,224,92,0.7)"; c.beginPath(); c.moveTo(540, 1560 - b); c.arc(540, 1560 - b, 230, -1.571, -1.571 + 1.047 + 0.03 * w); c.closePath(); c.fill(); ojos(c, 540, 1540 - b, 1.9, t, { boca: "o", cejas: -0.8, mira: 0.7 * w }); letrero(c, 540, 850, "10 minutes or more", 100, { fondo: "#8fe05c", k: entra(t, DEU - 0.15), ang: -0.03 }); return; } fondo(c, "#5b51a8", "#554b9f", 1930, "#3c3478"); for (let i = 0; i < 5; i++) { const k = p.rebota(p.rango(t, f.en("and") - 0.05 + i * 0.09, f.en("and") + 0.25 + i * 0.09)) * (t > f.en("and") - 0.05 + i * 0.09 ? 1 : 0), h = [760, 430, 250, 150, 90][i] * k; if (h > 30) { const x = 140 + i * 200; e.objeto(c, (c) => e.caja(c, x - 80, 1930 - h, 160, h, 22, i ? "#c5e84a" : "#ff3b4e")); if (h > 130) ojos(c, x, 1930 - h + 90 + 5 * Math.sin(t * 6 + i), i ? 0.7 : 0.95, t, { boca: h > 200 ? (i ? "raya" : "risa") : null, cejas: i ? 0 : 0.9 }); } } texto(c, 220, 1996, "first hours", 58, { color: "#fff" }); texto(c, 900, 1996, "later", 58, { color: "#fff" }); letrero(c, 540, 850, "worst part FIRST", 112, { fondo: "#ff3b4e", color: "#fff", k: entra(t, PITJOR - 0.35), ang: 0.03 });
  });
}
