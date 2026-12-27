// «This is Greg. Greg has no idea.» Greg, de cerca, con su cartel; no se entera de nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, GREG, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "greg@2", IDEA = f.en("idea");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [f.desde + 0.6, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#ffe08a", "#ffd76a", 1500); const n = t > f.en("greg", 2) - 0.05, b = 26 * Math.abs(Math.sin(t * 6)) * (n ? 0.3 : 1); sombra(c, 540, 2010, 230); gente(c, GREG, { x: 540, suelo: 2004 - b, alto: 1010, pose: n ? "piensa" : "saluda", cara: n ? "duda" : "contento", mira: n ? 0.6 : 0, giro: 0.04 * w, t }); e.objeto(c, (c) => e.caja(c, 440, 1640 - b, 200, 84, 16, "#fff")); texto(c, 540, 1684 - b, "GREG", 60); if (n) for (const [x, d] of [[210, 0], [870, 1.4], [800, 2.6]]) texto(c, x, 1090 + d * 60 + 20 * Math.sin(t * 5 + d), "?", 170, { color: "#fff", contorno: "#1f1b3d", k: entra(t, IDEA - 0.3 + d * 0.06), ang: 0.15 * Math.sin(t * 4 + d) }); letrero(c, 540, 850, n ? "no idea" : "hi, I'm Greg!", 124, { fondo: n ? "#ff9ec2" : "#fff", k: entra(t, n ? IDEA - 0.3 : f.desde + 0.1), ang: 0.03 });
  });
}
