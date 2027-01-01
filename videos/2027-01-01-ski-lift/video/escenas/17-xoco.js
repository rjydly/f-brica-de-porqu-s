// «Your boots touch the snow. And there's your brother. With two hot chocolates.» Las botas tocan la nieve; el pequeño espera con dos chocolates.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, GRAN, PETIT, neu, serra, tassa, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "your@17", BOTES = f.en("boots"), GERMA = f.en("brother"), XOCO = f.en("chocolates");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 1, y: 1960 }); const u = p.rebota(p.rango(t, BOTES - 0.3, BOTES + 0.2)), y = t < BOTES - 0.3 ? 1700 : p.mezcla(1700, 2120, u); polvo(c, 330, 2110, 200, p.rango(t, BOTES, BOTES + 0.5), { color: "#ffffff" }); sombra(c, 330, 2126, 160); if (t < BOTES + 0.15) { c.strokeStyle = "#ffb52e"; c.lineWidth = 12; c.beginPath(); c.moveTo(330, 900); c.lineTo(330, y - 560); c.stroke(); } gente(c, GRAN, { x: 330, suelo: y, alto: 840, pose: t > XOCO ? "arriba" : "quieto", cara: t > GERMA - 0.2 ? "feliz" : "listo", mira: 0.7, miraY: 0.2, t }); const v = p.llega(p.rango(t, GERMA - 0.4, GERMA)); const X = p.mezcla(1400, 790, v), Y = 2130 - 18 * Math.abs(Math.sin(t * 6)); sombra(c, X, 2134, 140); gente(c, PETIT, { x: X, suelo: Y, alto: 680, pose: "quieto", cara: "feliz", mira: -0.6, miraY: -0.2, t, manoI: [X - 130, Y - 260], manoD: [X + 130, Y - 260] }); tassa(c, X - 140, Y - 290, 0.8, t); tassa(c, X + 150, Y - 290, 0.8, t, { buida: 1 }); neu(c, t, 16); letrero(c, 540, 850, t > XOCO - 0.4 ? "HOT CHOCOLATE" : "on the GROUND", t > XOCO - 0.4 ? 104 : 118, { fondo: t > XOCO - 0.4 ? "#ffd23f" : "#8fe05c", k: entra(t, t > XOCO - 0.4 ? XOCO - 0.35 : BOTES - 0.1), ang: 0.03 });
  });
}
