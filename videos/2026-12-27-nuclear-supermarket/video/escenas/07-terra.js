// «Get down. Face down. Cover your head. And don't look at the flash.» Lola e Iris, encogidas en el suelo con las manos en la cabeza; llega el destello.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOL, botiga, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(7);
export const empieza = "get@7", AVALL = f.en("down"), CARA = f.en("face"), CAP = f.en("cover"), FLASH = f.en("flash");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAP, 1.06], [FLASH, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    botiga(c); const n = t > f.en("and") - 0.05, a = t > AVALL - 0.1; c.save(); sombra(c, 330, 1956, 230); gente(c, LOL, { x: 330, suelo: 1950, alto: 1000, pose: t > CARA - 0.1 ? "cubierto" : a ? "agachado" : "quieto", cara: n ? "ahogo" : "preocupado", mira: 0, miraY: 0.7, t }); sombra(c, 830, 1906, 190); gente(c, IRIS, { x: 830, suelo: 1900, alto: 860, pose: t > CARA + 0.15 ? "cubierto" : a ? "agachado" : "quieto", cara: n ? "ahogo" : "susto", mira: -0.3, miraY: 0.7, t: t + 0.6 }); if (n) { const l = p.latido(t, FLASH + 0.15, 0.9); c.fillStyle = "rgba(255,250,215," + 0.5 * l + ")"; c.fillRect(-900, -900, 2900, 3800); } c.restore(); letrero(c, 540, 850, n ? "don't look" : t > CAP - 0.15 ? "cover your head" : "get DOWN", n ? 130 : 116, { fondo: n ? "#ff5c5c" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? f.en("don't") - 0.05 : t > CAP - 0.15 ? CAP - 0.15 : f.desde + 0.05), ang: -0.03 });
  });
}
