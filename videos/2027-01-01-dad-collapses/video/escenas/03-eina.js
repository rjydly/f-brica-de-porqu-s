// «Almost everyone calls nine one one. And almost everyone forgets they already have the best tool.» Iris llama; alrededor, anillos y una pregunta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, cuina, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "almost@3", TRUCA = f.en("calls"), OBLIDA = f.en("forgets"), EINA = f.en("tool");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.1; cuina(c, t, { fosc: n ? 0.5 : 0.1 }); if (n) for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.strokeStyle = "rgba(255,210,63," + 0.7 * (1 - q) + ")"; c.lineWidth = 14; p.circulo(c, 540, 1600, 300 + 340 * q); c.stroke(); } sombra(c, 540, 2120, 190); gente(c, FILLA, { x: 540, suelo: 2114, alto: 1000, pose: "quieto", cara: n ? "duda" : "susto", habla: !n, mira: n ? 0.5 * Math.sin(t * 2) : 0.3, t, ...(n ? {} : { manoI: [385, 1480] }) }); if (!n) { c.save(); c.translate(372, 1440); c.rotate(-0.12); e.objeto(c, (c) => e.caja(c, -42, -82, 84, 164, 18, "#2b2a45")); c.restore(); } else for (const [x, d] of [[190, 0], [890, 1.5]]) texto(c, x, 1500 + 20 * Math.sin(t * 3 + d), "?", 300, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.12 * Math.sin(t * 2 + d) }); letrero(c, 540, 850, n ? "the BEST tool?" : "call 911", n ? 126 : 170, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? EINA - 0.4 : TRUCA - 0.2), ang: -0.03 });
  });
}
