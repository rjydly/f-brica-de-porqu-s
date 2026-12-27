// «When a friend says, text me when you get home, the best thing to do is text, home.» Nora e Iris se despiden bajo una farola; crece el móvil con HOME.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, bocadillo, entra, movil, NOR, nit, fanal, sombra, texto, letrero, IRIS } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, TEXT = f.en("text"), MILLOR = f.en("best"), HOME = f.en('home', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [TEXT, 1.0], [MILLOR - 0.1, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t, { y: 1860 }); const n = t > MILLOR - 0.1; if (!n) { fanal(c, 540, 1960); sombra(c, 290, 2046, 170); sombra(c, 800, 2046, 170); gente(c, { ...IRIS, ropa: "#ffd23f" }, { x: 290, suelo: 2040, alto: 960, pose: "saluda", cara: "contento", mira: 0.8, giro: 0.04 * w, t }); gente(c, NOR, { x: 790, suelo: 2040 - 14 * Math.abs(w), alto: 940, pose: "saluda", cara: "feliz", mira: -0.8, giro: -0.04 * w, t: t + 1 }); bocadillo(c, 540, 870, "text me when you get home!", 72, entra(t, 0.05), { ang: -0.02, lado: -1 }); return; } const k = p.rebota(p.rango(t, MILLOR - 0.1, MILLOR + 0.15)), h = t > HOME - 0.05; c.save(); c.translate(540, 1560); c.scale(k, k); movil(c, 0, 0, 1.75, t, { ang: 0.04 * w, dentro: (c) => { c.fillStyle = "#cfe6ff"; c.fillRect(-140, -250, 280, 520); const s = "home".slice(0, Math.floor(p.rango(t, HOME - 0.55, HOME) * 4.01)); if (s) { c.fillStyle = "#4f8cff"; c.beginPath(); c.roundRect(-90, -130, 200, 110, 34); c.fill(); texto(c, 10, -76, s, 66, { color: "#fff" }); } else { c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-100, -130, 170, 100, 34); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = "#8a92ab"; p.circulo(c, -58 + i * 42, -80 - 14 * Math.max(0, Math.sin(t * 9 - i)), 13); c.fill(); } } ojos(c, 0, 90, 1.1, t, { boca: h ? "risa" : "feliz", mira: 0.4 * w, miraY: h ? 0 : -0.8 }); } }); c.restore(); if (h) for (let i = 0; i < 8; i++) { const a = i * 0.785 + t; c.fillStyle = "#ffe04a"; p.estrella(c, 540 + Math.cos(a) * 430, 1560 + Math.sin(a) * 500, 5, 34 + 12 * w, 15, a); c.fill(); } letrero(c, 540, 850, "4 letters", 134, { fondo: "#8fe05c", k: entra(t, HOME - 0.05), ang: -0.03 });
  });
}
