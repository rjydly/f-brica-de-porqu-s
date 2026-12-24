// «So run. Straight away from the hive.» La colmena, furiosa, señala la salida; Bruno sale disparado como un cohete.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, campo, colmena, gente, nube, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", CORRE = f.en("run"), LEJOS = f.en("away");
export function pinta(c, t) {
  const u = p.rango(t, LEJOS - 0.35, f.hasta + 0.2), x = p.mezcla(600, 880, u * u), w = Math.sin(t * 9), k = t > CORRE;
  p.pantalla(c, { x: 540 + 60 * u, y: 1110, zoom: p.recorrido([[f.desde, 1.14], [CORRE, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    campo(c, t, { dx: -u * 600 }); if (u > 0) rayas(c, t, { dir: -1, n: 9, y0: 900, y1: 1700 }); colmena(c, 250 - 40 * u, 1430, 1.15, t, { brazo: 1, mira: 1, boca: k ? "o" : "mal" }); nube(c, 470 + 300 * u, 1060, t, { n: 12, rx: 200, ry: 150, s: 0.46 }); sombra(c, x, 1846, 170); if (k) for (const d of [0, 0.5]) polvo(c, x - 110, 1840, 260, (t * 2.8 + d) % 1, { dir: -1 }); gente(c, BRUNO, { x, suelo: 1840, alto: 880, pose: k ? "corre" : "tiembla", ritmo: 1.8, cara: k ? "grito" : "susto", mira: k ? 1 : -1, t, giro: k ? 0.12 : 0.03 * w });
  });
}
