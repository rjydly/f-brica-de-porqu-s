// «So try this. Thank you. I can’t. Have fun. That’s it. No fake cough.» Tres bloques caen y encajan; la tos, un virus de cartón con cara, intenta colarse y sale despedida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, letrero, ojos, rayos, texto, tiembla, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", GRACIAS = f.en("thank"), PUEDO = f.en("can't"), PASALO = f.en("fun"), TOS = f.en("cough");
export function pinta(c, t) {
  const B = [["thank you!", GRACIAS, "#ffd23f"], ["I can't.", f.en("i"), "#ff8fb0"], ["have fun!", f.en("have"), "#8fe05c"]], g = t > f.en("no") - 0.15, v = p.rango(t, TOS - 0.05, TOS + 0.4), [dx, dy] = tiembla(t, B[2][1] + 0.12, 0.2, 12), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.08], [GRACIAS, 1], [f.en("no") - 0.15, 1.04], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#bfe0ff", "#b2d6fa", 1500); c.fillStyle = "#5a8ad0"; c.fillRect(-900, 2010, 2900, 900); B.forEach(([s, T, col], i) => { const y = p.mezcla(700, 1860 - i * 270, Math.min(1, p.rango(t, T - 0.18, T + 0.08) ** 2)), q = i % 2 ? -1 : 1; if (t > T - 0.18) { c.save(); c.translate(540 + 14 * q, y); c.rotate(0.012 * w * q); e.objeto(c, (c) => { e.caja(c, -340, -115, 680, 262, 46, col); }); texto(c, 78, 24, s, 82, { color: "#1f1b3d" }); c.restore(); ojos(c, 540 + 14 * q - 250, y + 10, 0.85, t + i, { boca: g ? "o" : "feliz", mira: g ? 0.8 : 0.3 }); } }); if (g) { const X = p.mezcla(p.mezcla(1400, 880, p.llega(p.rango(t, f.en("no") - 0.15, f.en("fake")))), 1500, v), Y = 1130 - 200 * v; e.objeto(c, (c) => { for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 2; tira(c, [X, Y, X + Math.cos(a) * 170, Y + Math.sin(a) * 170], 26, "#7ec86a"); e.bola(c, X + Math.cos(a) * 170, Y + Math.sin(a) * 170, 22, "#7ec86a"); } e.bola(c, X, Y, 120, "#a5e08c"); }); ojos(c, X, Y - 10, 1.2, t, { boca: "o", cejas: -0.7, mira: -0.8 }); estallido(c, 830, 1130, 260, p.rango(t, TOS - 0.05, TOS + 0.25), "#fff"); } letrero(c, 540, 870, t > TOS - 0.05 ? "no cough!" : g ? "ahem" : t > f.en("that's") - 0.1 ? "that's it" : "the recipe", 110, { fondo: t > TOS - 0.05 ? "#ff5c5c" : "#fff", color: t > TOS - 0.05 ? "#fff" : "#1f1b3d", k: t > TOS - 0.05 ? p.rebota(p.rango(t, TOS - 0.05, TOS + 0.15)) : p.rebota(p.rango(t, f.desde, f.desde + 0.2)), ang: -0.03 }); void PUEDO; void PASALO;
  });
}
