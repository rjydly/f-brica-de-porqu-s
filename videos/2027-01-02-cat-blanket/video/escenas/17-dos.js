// «And out comes the cat. And, another cat. You're going to need a second box.» Sale el gatito de debajo del coche; detrás, otro gordo y gris. Dos cajas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, NORAH, GRIS, gatCap, gatVa, pati, caixa, cotxe, sombra, corazones, rot } from "../comun.js";
const f = voz.frase(17);
export const empieza = "and@17", SURT = f.en("comes"), ALTRE = f.en("another"), SEGONA = f.en("second");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SEGONA - 0.5, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("you're") - 0.05; if (!n) { pati(c, t, { dia: 1, y: 1900 }); cotxe(c, 760, 2000, 1.12, t, { bota: 5 * Math.abs(Math.sin(t * 9)) * (t < ALTRE + 0.5 ? 1 : 0) }); const X = p.mezcla(760, 290, p.rango(t, f.desde, ALTRE + 0.1)), Y = p.mezcla(960, 760, p.rango(t, ALTRE - 0.25, FIN)); if (t > ALTRE - 0.25) { sombra(c, Y, 2130, 190); gatVa(c, Y, 2130, 1.1, t, { ...GRIS, dir: -1, boca: "raya", cejas: 0.5 }); } sombra(c, X, 2150, 150); gatVa(c, X, 2150, 0.95, t, { dir: -1, boca: "feliz", quiet: p.rango(t, ALTRE, ALTRE + 0.1) }); }
    else { pati(c, t, { dia: 1, y: 1900 }); sombra(c, 540, 2010, 170); gente(c, NORAH, { x: 540, suelo: 2004, alto: 940, pose: "jarras", cara: "contento", t }); for (const [q, x, G, T] of [[0, 250, {}, f.en("you're") - 0.05], [1, 830, GRIS, SEGONA - 0.2]]) { const k = p.rebota(p.rango(t, T, T + 0.25)); if (t < T) continue; sombra(c, x, 2102, 240); caixa(c, x, 2096, 0.78 * k, t, { palla: 1, col: q ? "#ff9a5c" : "#4fb3c8", dins: (c) => gatCap(c, 0, -160, q ? 0.78 : 0.68, t, { ...G, boca: "feliz", cierra: Math.sin(t * 2 + q) > 0.85 ? 1 : 0, mira: q ? -0.5 : 0.5 }) }); } corazones(c, 540, 1180, t, { n: 5, ancho: 820, alto: 220 }); }
    rot(c, t, [[SURT - 0.3, "HELLO.", "#8fe05c"], [ALTRE - 0.15, "...and ANOTHER", "#ffd23f"], [SEGONA - 0.15, "box NUMBER TWO", "#ffb36a"]]);
  });
}
