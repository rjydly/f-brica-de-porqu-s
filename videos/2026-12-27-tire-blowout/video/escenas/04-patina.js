// «Slam the brakes, and the good tires grab the road. The pancake slides.» Suelo helado para una sola: las buenas clavan garras en el asfalto y la tortita pasa patinando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, goma, via, sombra, polvo, rayas, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "slam@4", BUENAS = f.en("good"), AGARRAN = f.en("grab"), RESBALA = f.en("slides");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [AGARRAN, 1.06], [RESBALA, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("the", 4) - 0.1, x = p.mezcla(-300, 1350, p.rango(t, f.en("the", 4) - 0.1, FIN + 0.35)), b = p.latido(t, AGARRAN, 0.2); via(c, t, 0, { y: 1560 }); for (let i = 0; i < 2; i++) { const X = 290 + i * 470; sombra(c, X, 1826, 190); goma(c, X + (n ? 0 : 6 * Math.sin(t * 40)), 1820 + 12 * b, 1.05, t, { gira: Math.min(t, AGARRAN) * 9, boca: n ? "o" : "raya", cejas: n ? 0.6 : 0.9, mira: n ? Math.max(-0.9, Math.min(0.9, (x - X) / 400)) : 0, miraY: n ? 0.6 : 0 }); e.objeto(c, (c) => { for (let j = -2; j <= 2; j++) e.pieza(c, (g) => p.poligonoRedondo(g, [[X + j * 60 - 24, 1796], [X + j * 60 + 24, 1796], [X + j * 60, 1880 - 40 * (1 - p.rango(t, BUENAS, AGARRAN))]], 6), "#fff"); }); } if (t > AGARRAN && t < AGARRAN + 0.6) for (const q of [-1, 1]) polvo(c, 540 + q * 330, 1850, 130, p.rango(t, AGARRAN, AGARRAN + 0.6), { dir: q, color: "#dfe3ee" }); if (n) { sombra(c, x, 2086, 250); goma(c, x, 2080, 1.05, t, { pla: 1, boca: "risa", cejas: 0.6, mira: 0.7, ang: 0.06 * w, brazos: [[-330, -190 + 30 * w], [330, -190 - 30 * w]] }); rayas(c, t, { y0: 1950, y1: 2080, dir: -1, n: 5 }); } letrero(c, 540, 850, n ? "wheeeee" : "GRAB!", 150, { fondo: n ? "#8fdcff" : "#8fe05c", k: entra(t, n ? RESBALA - 0.3 : AGARRAN - 0.1), ang: 0.03 });
  });
}
