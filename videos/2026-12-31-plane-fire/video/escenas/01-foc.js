// «The plane is on fire. Never grab your bag.» Nora en su asiento, fuego en las ventanillas; se le va la mano a la maleta: no.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, cabina, seient, maleta, sombra, tiembla, letrero, prohibido, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, AVIO = f.en("plane"), FOC = f.en("fire"), MAI = f.en("Never"), BOSSA = f.en("bag");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MAI - 0.05, [sx, sy] = tiembla(t, 0.3, 0.6, 14); c.save(); c.translate(sx, sy); cabina(c, t, { fosc: 0.05 }); for (const [x, Q, i] of [[110, BRUNO, 0], [930, LOLA, 1]]) { const b = 10 * Math.abs(Math.sin(t * 7 + i)); gente(c, Q, { x, suelo: 2150 - b, alto: 820, pose: "cabeza", cara: "grito", mira: 0, t: t + i }); seient(c, x, 2250, 1.05); } sombra(c, 500, 2130, 190); gente(c, JO, { x: n ? 440 : 520, suelo: 2130, alto: 1000, pose: n ? "quieto" : "boca", cara: "susto", mira: n ? 0.8 : -0.3, giro: 0.03 * Math.sin(t * 6), t, ...(n ? { manoD: [660, 1650] } : {}) }); if (n) { maleta(c, 740, 2090, 0.9, t, "#ff5c8a", 0.05 * Math.sin(t * 9)); prohibido(c, 740, 1910, 190, entra(t, BOSSA - 0.1)); } c.restore(); letrero(c, 540, 850, n ? "NOT the bag" : "FIRE!", n ? 140 : 210, { fondo: n ? "#fff" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? MAI : 0.12), ang: -0.03 });
  });
}
