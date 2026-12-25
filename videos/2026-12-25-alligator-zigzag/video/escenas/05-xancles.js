// «You can beat that. Maybe even in flip-flops.» Bruno cruza la meta; luego, primer plano: las chanclas corren solas, con cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, chancla, confeti, gente, letrero, pantano, polvo, rayos, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "you@5", GANAS = f.en("beat"), CHANCLAS = f.en("flipflops");
export function pinta(c, t) {
  const n = t > f.en("maybe") - 0.12, w = Math.sin(t * 14);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [GANAS, 1], [f.en("maybe") - 0.12, 1.06], [f.en("maybe"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { pantano(c, t, { vx: t * 900 }); sombra(c, 540, 1996, 180); gente(c, BRU, { x: 540, suelo: 1990 - 20 * Math.abs(Math.sin(t * 7)), alto: 920, pose: "arriba", cara: "contento", mira: 0, giro: 0.05 * w, t }); e.objeto(c, (c) => e.caja(c, 270, 1570, 540, 46, 10, "#ff5c5c")); if (t > GANAS - 0.2) letrero(c, 540, 870, "you: 1st", 130, { fondo: "#ffd23f", k: p.rebota(p.rango(t, GANAS - 0.2, GANAS)), ang: -0.03 }); confeti(c, 540, 1100, t, GANAS, { n: 24, fuerza: 700 }); return; } rayos(c, t, "#8fdcff", "#80d2fa", 1700); c.fillStyle = "#9ccf6a"; c.fillRect(-900, 1900, 2900, 900); for (let i = 0; i < 2; i++) polvo(c, 200, 1960, 260, (t * 2.6 + i / 2) % 1, { dir: -1 }); chancla(c, 400, 1700 - 90 * Math.max(0, w), 1.25, t, { ang: -0.25 * w, col: "#ffd23f" }); chancla(c, 680, 1960 - 90 * Math.max(0, -w), 1.35, t, { ang: 0.25 * w, col: "#ffb52e" }); if (t > CHANCLAS - 0.2) letrero(c, 540, 870, "flip! flop!", 130, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, CHANCLAS - 0.2, CHANCLAS)) * (1 + 0.04 * w), ang: 0.03 });
  });
}
