// «So it was never about the distance. It’s about how you face each other.» El Sol y la Tierra en un sofá, enfadados, dándose la espalda; una cinta métrica entre los dos; se giran y se miran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { corazones, fondo, letrero, sol, sombra, tierra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", DIST = f.en("distance"), CARA = f.en("face");
export function pinta(c, t) {
  const g = t > CARA - 0.15, w = Math.sin(t * 4), k = p.rebota(p.rango(t, CARA - 0.15, CARA + 0.2));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [DIST, 1], [CARA, 1.08], [f.hasta + 0.4, 1.14]])(t) }, () => {
    fondo(c, "#7fb8b0", "#76afa7", 1880, "#4f8078"); sombra(c, 540, 2010, 520); e.objeto(c, (c) => { e.caja(c, 60, 1300, 960, 500, 90, "#ff7a5c"); }); sol(c, 330, 1500 + 6 * w, 190, t, { mira: g ? 0.9 : -0.9, cejas: g ? 0 : 0.8, boca: g ? "feliz" : "mal", brazoI: g ? null : [-0.2, 0.55], brazoD: g ? [1.15, 0.45] : [0.2, 0.6] }); tierra(c, 760, 1500 - 6 * w, 180, t, { ang: g ? p.mezcla(0.41, -0.3, k) : 0.41, mira: g ? -0.9 : 0.9, cejas: g ? 0 : 0.8, boca: g ? "feliz" : "mal" }); e.objeto(c, (c) => { e.caja(c, 30, 1690, 1020, 220, 60, "#ff8f73"); e.caja(c, -10, 1540, 150, 390, 60, "#ff7a5c"); e.caja(c, 940, 1540, 150, 390, 60, "#ff7a5c"); for (const x of [70, 960]) e.caja(c, x, 1910, 50, 90, 10, "#8a5a34"); }); if (!g && t > DIST - 0.5) { const L = 460 * p.llega(p.rango(t, DIST - 0.5, DIST)); e.objeto(c, (c) => { e.caja(c, 310, 1200, L, 64, 8, "#ffd23f"); e.caja(c, 250, 1176, 110, 112, 26, "#4c5a80"); }); c.fillStyle = "#1f1b3d"; for (let i = 1; i < L / 40 - 1; i++) c.fillRect(350 + i * 40, 1206, 6, i % 4 ? 22 : 40); } if (g) corazones(c, 545, 1330, t, { n: 7, ancho: 420, alto: 400, tam: 52 });
  });
}
