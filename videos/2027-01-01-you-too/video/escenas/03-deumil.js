// «Here's what happened. Somebody says, have a nice day. You say, you too. You've done it ten thousand times.» La vecina, la cajera, el conductor: a todos, «you too».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, texto, letrero, NORA, TEO, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(3);
export const empieza = "here's@3", DIA = f.en("nice"), TU = f.en("you"), DEU = f.en("thousand");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd6c4", "#86cdbb", 2060, "#4fa08a"); const n = t > f.en("you've") - 0.1, v = (t - f.desde) * (n ? 620 : 250); const L = [LOLA, ABUELO, NORA, SAMIR, IRIS, BRUNO]; for (let i = 0; i < 6; i++) { const X = 1180 - ((v + i * 330) % 1980) + 330; if (X < -300 || X > 1400) continue; sombra(c, X, 2040, 130); gente(c, L[i], { x: X, suelo: 2030, alto: 760, pose: "saluda", cara: "feliz", habla: true, t: t + i }); } sombra(c, 330, 2170, 180); gente(c, TEO, { x: 330, suelo: 2160 - 18 * Math.abs(Math.sin(t * 9)), alto: 900, pose: "camina", cara: "feliz", habla: true, mira: 0.7, t }); for (let i = 0; i < 4; i++) { const q = (t * (n ? 1.4 : 0.8) + i / 4) % 1; if (t < TU - 0.1) break; c.globalAlpha = Math.sin(q * 3.14); texto(c, 380 + 160 * (i % 2) + 120 * q, 1250 - 200 * q, "you too", 76, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.08 * (i % 2 ? 1 : -1) }); c.globalAlpha = 1; } letrero(c, 540, 850, n ? "10,000 times" : t > TU - 0.2 ? "YOU TOO" : "have a NICE day", n ? 136 : t > TU - 0.2 ? 176 : 110, { fondo: n ? "#ffd23f" : t > TU - 0.2 ? "#8fe05c" : "#fff", k: entra(t, n ? DEU - 0.3 : t > TU - 0.2 ? TU - 0.15 : DIA - 0.2), ang: -0.03 });
  });
}
