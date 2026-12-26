// «Water hugs it.» El agua, una gota enorme, abraza a la lata con todas sus fuerzas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, rayos, entra, llauna, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "water@8", ABRACA = f.en("hugs");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ABRACA, 1.14], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rebota(p.rango(t, f.desde - 0.05, ABRACA + 0.1)); rayos(c, t, "#ffd6e6", "#ffcadf", 1500); corazones(c, t); const z = 10 * Math.sin(t * 12) * (t > ABRACA ? 1 : 0); sombra(c, 540, 2006, 330); c.save(); c.translate(540 + 360 * (1 - u) + z, 1990); c.scale(2.6, 2.9); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(10, -330); g.bezierCurveTo(40, -240, 140, -190, 140, -110); g.bezierCurveTo(140, 40, -140, 40, -140, -110); g.bezierCurveTo(-140, -190, -30, -230, 10, -330); g.closePath(); }, "#4aa8e8")); c.restore(); ojos(c, 540 + 360 * (1 - u) + z, 1380, 1.7, t, { boca: "risa", cierra: t > ABRACA ? 1 : 0, mira: -0.6 }); llauna(c, 540 + z, 2010, 0.98, t, { frio: t > ABRACA + 0.2 ? 1 : 0, boca: t > ABRACA ? "o" : "feliz", cejas: 0.4, mira: 0.3 * w }); e.objeto(c, (c) => { for (const q of [-1, 1]) { const X = 540 + z + 360 * (1 - u); tira(c, [X + q * 330, 1700, X + q * 250, 1870, 540 + z + q * 60 * u + q * 160 * (1 - u), 1850 + q * 16], 70, "#4aa8e8"); e.bola(c, 540 + z + q * 50 * u + q * 160 * (1 - u), 1850 + q * 18, 50, "#fff"); } }); letrero(c, 540, 850, "HUG!", 170, { fondo: "#ff9cc0", k: entra(t, ABRACA - 0.05), ang: -0.04 });
  });
}
