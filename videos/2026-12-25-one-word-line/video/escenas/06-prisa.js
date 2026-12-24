// «Then they gave a reason. Because I’m in a rush. More than nine out of ten said yes.» Teo corre en el sitio con las hojas volando; corte a los votos: nueve verdes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO70, bocadillo, gente, hoja, letrero, polvo, rayas, setenta, sombra, votos } from "../comun.js";
const f = voz.frase(6);
export const empieza = "then@6", PORQUE = f.en("because"), PRISA = f.en("rush"), NUEVE = f.en("nine"), SI = f.en("yes"), MAS = f.en("more");
export function pinta(c, t) {
  const n = t > MAS - 0.08, w = Math.sin(t * 9), k = t > PORQUE - 0.1;
  if (n) { const q = Math.min(9, Math.floor(p.rango(t, MAS, MAS + 0.7) * 9.99)); p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[MAS - 0.08, 1.08], [f.hasta + 0.4, 1]])(t) }, () => { c.fillStyle = "#2f6f5c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#367a66"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 3700); votos(c, t, 9, MAS - 0.05, { paso: 0.075 }); letrero(c, 540, 800, `${q}+ / 10`, 190, { fondo: "#ffd23c", color: "#1f1b3d", k: 1 + 0.16 * p.latido(t, SI, 0.25), ang: -0.03 + 0.015 * w }); }); return; }
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.02], [PORQUE, 1], [MAS, 1.1]])(t) }, () => {
    setenta(c, t); if (k) rayas(c, t, { dir: -1, n: 9, y0: 1000, y1: 1800 }); sombra(c, 850, 1846, 150); gente(c, COLA[4], { x: 850, suelo: 1840, alto: 880, pose: "quieto", cara: k ? "susto" : "duda", mira: -1, giro: 0.03 * w, t }); sombra(c, 400, 1966, 180); if (k) polvo(c, 290, 1960, 240, (t * 2.8) % 1, { dir: -1 }); gente(c, TEO70, { x: 400, suelo: 1960, alto: 980, pose: k ? "corre" : "piensa", ritmo: 1.8, cara: k ? "grito" : "listo", mira: 1, giro: k ? 0.08 : 0.03 * w, t }); if (k) for (let i = 0; i < 5; i++) { const u = (t * 1.1 + i / 5) % 1; c.save(); c.globalAlpha = 1 - u * u; hoja(c, 500 - 620 * u, 1330 - 260 * Math.sin(Math.PI * u) + 50 * i, 0.72, t * 5 + i); c.restore(); } if (k) bocadillo(c, 500, 790, "Because I'm in a rush!", 82, p.rebota(p.rango(t, PORQUE - 0.1, PORQUE + 0.1)), { ang: 0.015 * w });
  });
}
