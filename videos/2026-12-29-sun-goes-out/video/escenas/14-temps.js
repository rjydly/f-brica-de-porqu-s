// «Send this to that person. You have time.» Lola y Teo, con los móviles, se abrazan de lejos mientras amanece.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, LOLA2, mar, solet, sombra, corazones, letrero, TEO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AQUELLA = f.en("that"), TEMPS = f.en("time");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde, TEMPS)); mar(c, t, 0.0); solet(c, 540, 1420 - 260 * u, 170, t); c.fillStyle = "#3fa9e8"; c.fillRect(-900, 1480, 2900, 180); const y = 1840 - 0; c.fillStyle = "#ffe0a0"; c.fillRect(-900, 1780, 2900, 1300); const b = 12 * Math.abs(Math.sin(t * 5)); sombra(c, 250, 2096, 180); sombra(c, 830, 2096, 180); gente(c, LOLA2, { x: 250, suelo: 2090 - b, alto: 940, pose: "quieto", cara: "contento", mira: 0.8, t, manoD: [430, 1640 - b] }); gente(c, TEO, { x: 830, suelo: 2090 - 12 + b, alto: 940, pose: "quieto", cara: "contento", mira: -0.8, t: t + 0.7, manoI: [650, 1640 + b] }); movil(c, 450, 1580 - b, 0.4, t, { ang: 0.1 }); movil(c, 630, 1580 + b, 0.4, t, { ang: -0.1 }); corazones(c, 540, 1500, t); letrero(c, 540, 850, t > TEMPS - 0.6 ? "you have TIME" : "THAT person", 130, { fondo: t > TEMPS - 0.6 ? "#ffd23f" : "#ff9ec2", k: entra(t, t > TEMPS - 0.6 ? TEMPS - 0.45 : AQUELLA - 0.15), ang: -0.03 });
  });
}
