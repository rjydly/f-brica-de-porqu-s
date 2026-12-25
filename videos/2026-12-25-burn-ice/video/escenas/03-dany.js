// «But your skin is already having a bad day. And ice can damage it even more.» La mano, triste, bajo su nubecita; el cubito la abraza; la mano se pone azul y tiembla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, hielo, letrero, mano, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", DIA = f.en("day"), DANA = f.en("damage"), MAS = f.en("more");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("and") - 0.1, DANA)), g = t > DANA, w = Math.sin(t * 34) * (g ? 1 : 0), v = Math.sin(t * 3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [DIA, 1.02], [DANA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, g ? "#a9c8f0" : "#c9c4e0", g ? "#9fc0ea" : "#c0bad8", 1990, "#8a84b0"); const X = p.mezcla(540, 360, u); if (u < 0.5) { e.objeto(c, (c) => { for (const [a, b, r] of [[-120, 10, 80], [0, -40, 104], [120, 10, 84], [0, 20, 90]]) e.bola(c, X + a + 14 * v, 1120 + b, r, "#8a92ab"); }); c.fillStyle = "#4cb4ff"; for (let i = 0; i < 9; i++) { const q = (t * 1.3 + i * 0.37) % 1; p.ovalo(c, X - 150 + i * 38, 1190 + 330 * q, 7, 20); c.fill(); } } mano(c, X + 6 * w, 1960, 1.25, t, { boca: g ? "o" : "mal", cejas: -0.9, mira: u > 0.3 ? 0.8 : 0 }); if (g) { c.fillStyle = "rgba(90,160,255,0.35)"; p.ovalo(c, X + 30, 1780, 220, 250); c.fill(); } if (u > 0) hielo(c, p.mezcla(1500, 760, u), 1900, 1.25, t, { mira: -0.7, boca: "feliz", cejas: 0, brazos: [[-270, -210], [-250, -60]] }); if (g) for (let i = 0; i < 7; i++) { c.fillStyle = "#fff"; p.estrella(c, 130 + (i * 71) % 420, 1520 + (i * 131) % 460, 6, 28 + 8 * Math.sin(t * 6 + i), 11, t + i); c.fill(); } letrero(c, 540, 870, g ? "too much hug" : "bad day", 112, { fondo: g ? "#bfeaff" : "#fff", k: p.rebota(p.rango(t, g ? DANA : DIA - 0.2, (g ? DANA : DIA - 0.2) + 0.2)), ang: -0.03 }); void MAS; void sombra;
  });
}
