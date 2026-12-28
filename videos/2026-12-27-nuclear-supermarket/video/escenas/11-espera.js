// «So you wait. One hour. Ten. Twenty-four.» Lola e Iris, sentadas en el pasillo a media luz; el reloj da vueltas: 1, 10, 24 horas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOL, botiga, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", UNA = f.en("one"), DEU = f.en("ten"), DIA = f.en("twenty-four");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [UNA, 1.03], [DEU, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    botiga(c); c.fillStyle = "rgba(24,20,70,0.5)"; c.fillRect(-900, -900, 2900, 3800); sombra(c, 330, 2006, 220); sombra(c, 790, 2006, 200); gente(c, LOL, { x: 330, suelo: 2000, alto: 960, pose: "sentado", cara: t > DIA - 0.1 ? "dormido" : "preocupado", mira: 0.4, miraY: -0.4, giro: 0.02 * w, t }); gente(c, IRIS, { x: 790, suelo: 2000, alto: 900, pose: "sentado", cara: t > DEU - 0.1 ? "dormido" : "triste", mira: -0.4, giro: -0.03 * w, t: t + 0.7 }); const a = (t - f.desde) * (t > DEU ? 7 : 4); e.objeto(c, (c) => { e.bola(c, 540, 1190, 140, "#ffd23f"); e.bola(c, 540, 1190, 108, "#fff"); }); c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; for (const [q, l, W] of [[a, 84, 12], [a / 6, 54, 16]]) { c.lineWidth = W; c.beginPath(); c.moveTo(540, 1190); c.lineTo(540 + l * Math.sin(q), 1190 - l * Math.cos(q)); c.stroke(); } const L = t > DIA - 0.1 ? ["24 HOURS", DIA] : t > DEU - 0.1 ? ["10 hours", DEU] : ["1 hour", UNA]; letrero(c, 540, 850, L[0], 140, { fondo: L[1] === DIA ? "#8fe05c" : "#fff", k: entra(t, L[1] - 0.1), ang: -0.03 });
  });
}
