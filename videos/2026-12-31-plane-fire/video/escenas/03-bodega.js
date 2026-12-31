// «Almost everyone stands up and opens the bin. And almost everyone forgot to count one thing.» Todos de pie abriendo el maletero; Nora piensa en un número.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, cabina, seient, maleta, sombra, texto, letrero, BRUNO, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(3);
export const empieza = "almost@3", DRET = f.en("stands"), OBRE = f.en("bin"), COMPTA = f.en("count");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OBRE + 0.3, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and", 2) - 0.05; cabina(c, t, { obert: 1, y: 20 }); const u = p.llega(p.rango(t, DRET - 0.25, DRET + 0.1)); [[BRUNO, 170, 960], [SAMIR, 500, 980], [LOLA, 850, 940]].forEach(([Q, x, H], i) => { const b = 12 * Math.abs(Math.sin(t * 6 + i)); sombra(c, x, 2140, 150); gente(c, Q, { x, suelo: 2130 + 330 * (1 - u) - b, alto: H, pose: u > 0.5 ? "arriba" : "quieto", cara: n ? "duda" : "susto", mira: 0.3 - i * 0.3, miraY: -0.7, t: t + i }); }); if (t > OBRE - 0.3) { maleta(c, 640, 1130, 0.42, t, "#ff5c8a", 0.1 * Math.sin(t * 8)); maleta(c, 830, 1130, 0.4, t, "#4c8dff", -0.1 * Math.sin(t * 8)); } if (n) { c.fillStyle = "rgba(30,24,70,0.55)"; c.fillRect(-900, -900, 2900, 3800); const k = entra(t, COMPTA - 0.35); c.save(); c.translate(540, 1800); c.scale(k, k); for (let i = 0; i < 4; i++) { c.save(); c.translate(-330 + i * 220, 10 * Math.sin(t * 4 + i)); seient(c, 0, 220, 0.72, i === Math.floor(t * 4) % 4 ? "#ffd23f" : "#3f6fd8"); texto(c, 0, 60, "?", 150, { color: "#fff", contorno: "#1f1b3d" }); c.restore(); } c.restore(); } letrero(c, 540, 850, n ? "forgot to COUNT" : "the BIN", n ? 108 : 176, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? COMPTA - 0.2 : OBRE - 0.15), ang: -0.03 });
  });
}
