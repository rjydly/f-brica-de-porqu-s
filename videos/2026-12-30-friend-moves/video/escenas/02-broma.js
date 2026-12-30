// «A joke tutorial. Please help your friends. Now, step one.» Samir guiña el ojo; detrás, la torre de cajas se tambalea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, caixa, sombra, letrero, SAMIR } from "../comun.js";
const f = voz.frase(2);
export const empieza = "a@2", BROMA = f.en("joke"), AMICS = f.en("friends"), UN = f.en("one");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const a = 0.05 * Math.sin(t * 3); for (let i = 0; i < 5; i++) caixa(c, 790 + Math.sin(a * 1.4) * i * 175, 2080 - i * 176, 1.05, { ang: a * (0.5 + i * 0.3), txt: ["HEAVY", "BOOKS", "ROCKS?", "BOOKS 2", "MISC"][i], col: ["#d9a066", "#cf9358", "#e0ac74", "#d9a066", "#cf9358"][i] }); sombra(c, 340, 2106, 200); gente(c, SAMIR, { x: 340, suelo: 2100, alto: 1000, pose: t > AMICS - 0.3 ? "arriba" : "jarras", cara: t > AMICS - 0.3 ? "feliz" : "listo", mira: 0.2, habla: true, giro: 0.03 * w, t }); const n = t > UN - 0.4; letrero(c, 540, 850, n ? "STEP 1" : t > AMICS - 0.4 ? "please HELP them" : "it's a JOKE", n ? 180 : t > AMICS - 0.4 ? 104 : 136, { fondo: n ? "#ffd23f" : "#8fe05c", k: entra(t, n ? UN - 0.3 : t > AMICS - 0.4 ? AMICS - 0.3 : BROMA - 0.15), ang: -0.03 });
  });
}
