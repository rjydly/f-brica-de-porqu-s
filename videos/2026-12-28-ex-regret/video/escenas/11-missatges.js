// «And your ex writes back. Hi, grandma. Tell her I say hi. And say hi to the cousin. I recognized the hand.» Los mensajes del ex llegan uno a uno; Lola se hunde tras la almohada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, texto, LOLA } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", RESPON = f.en("back"), HOLA = f.en("hi"), DIGA = f.en("tell"), COSI2 = f.en("cousin"), MA = f.en("recognized");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [HOLA, 1.04], [f.en('and', 2) - 0.05, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const L = [["Hi, grandma.", HOLA], ["Tell her I say hi.", DIGA], ["Hi to the cousin.", COSI2 - 0.5], ["I know that hand.", MA - 0.2]], i = L.filter(([, T]) => t > T - 0.1).length; c.fillStyle = "#1f1d4a"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "rgba(150,200,255,0.14)"; p.circulo(c, 540, 1500, 640 + 16 * w); c.fill(); L.forEach(([s, T], j) => { const k = entra(t, T - 0.1); if (k <= 0) return; c.save(); c.translate(60, 800 + j * 180); c.scale(k, k); e.objeto(c, (c) => e.caja(c, 0, -76, 780, 152, 54, j === 3 ? "#ff5c8a" : "#fff")); texto(c, 390, 4, s, 82, { color: j === 3 ? "#fff" : "#1f1b3d" }); c.restore(); }); if (!i) for (let j = 0; j < 3; j++) { c.fillStyle = "rgba(255,255,255," + (0.45 + 0.45 * Math.sin(t * 7 - j)) + ")"; p.circulo(c, 150 + j * 70, 800, 22); c.fill(); } const y = 2440 + i * 45; gente(c, LOLA, { x: 640, suelo: y, alto: 1050, pose: "quieto", cara: i > 2 ? "grito" : i ? "ahogo" : "susto", mira: -0.4, miraY: -0.7, giro: 0.008 * Math.sin(t * 24), t }); e.objeto(c, (c) => e.caja(c, 200, 2040 + 5 * w, 900, 420, 90, "#8f93c9"));
  });
}
