// «Then, three hours later. Warm water. Nobody looking. And the library opens again.» Vapor caliente; la persiana sube y un viejo bibliotecario se despereza entre los libros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, tira, rayos, entra, bano, ducha, BRB, biblio, letrero, ABUELO } from "../comun.js";
const f = voz.frase(9);
export const empieza = "then@9", TRES = f.en("three"), CALENT = f.en("warm"), OBRE = f.en("opens");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TRES, 1.05], [f.en('nobody'), 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05, m = t > CALENT - 0.05; if (!m) { rayos(c, t * 2, "#8a7ae0", "#7d6cd8", 1500); e.objeto(c, (c) => { e.bola(c, 540, 1560, 370, "#fff"); }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; c.fillStyle = "#1f1b3d"; p.circulo(c, 540 + Math.cos(a) * 310, 1560 + Math.sin(a) * 310, 14); c.fill(); } const g = (t - f.desde) * 9; tira(c, [540, 1560, 540 + Math.sin(g) * 270, 1560 - Math.cos(g) * 270], 14, "#ff3b4e"); tira(c, [540, 1560, 540 + Math.sin(g / 8) * 180, 1560 - Math.cos(g / 8) * 180], 22, "#33324f"); ojos(c, 540, 1660, 1.3, t, { boca: "risa" }); letrero(c, 540, 850, "+ 3 hours", 144, { fondo: "#ffd23f", k: entra(t, TRES - 0.2), ang: 0.03 }); return; } if (!n) { bano(c, t); ducha(c, 520, 1790, t, { cara: "contento", op: { quien: BRB, cierra: 1 } }); for (let i = 0; i < 6; i++) { const q = (t * 0.35 + i / 6) % 1; c.fillStyle = "rgba(255,255,255," + 0.7 * Math.sin(q * 3.14) + ")"; p.nube(c, 60 + i * 200, 1500 - 700 * q, 260, 150); c.fill(); } letrero(c, 540, 850, "ahhhhh", 144, { fondo: "#8fdcff", k: entra(t, CALENT), ang: -0.02 }); return; } rayos(c, t, "#ffe08a", "#ffd76a", 1500); const k = p.suaviza(p.rango(t, OBRE - 0.35, OBRE + 0.15)); biblio(c, 540, 1990, 1.15, t, { tanca: 1 - k, boca: k > 0.6 ? "risa" : "raya", mira: 0, cierra: k > 0.6 ? 0 : 1, dins: (c) => gente(c, ABUELO, { x: 0, suelo: 130, alto: 470, pose: "arriba", cara: k > 0.8 ? "contento" : "dormido", giro: 0.05 * w, t }) }); letrero(c, 540, 850, "OPEN!", 160, { fondo: "#8fe05c", k: entra(t, OBRE), ang: 0.03 });
  });
}
