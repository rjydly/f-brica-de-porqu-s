// «So, first question. Can you get out? If the way is clear, go. Run to a neighbor.» Teo sale por atrás y corre hacia la casa con luz de los vecinos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, habitacio, casa, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", SORTIR = f.en("out"), CLAR = f.en("clear"), VEI = f.en("neighbor");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CLAR, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("if") - 0.05) { habitacio(c, { x: 40 }); sombra(c, 480, 2030, 180); gente(c, TEOP, { x: 480, suelo: 2024, alto: 980, pose: "piensa", cara: "duda", mira: w, t }); letrero(c, 540, 850, "way OUT?", 146, { fondo: "#8fe05c", k: entra(t, SORTIR - 0.2), ang: -0.03 }); return; } c.fillStyle = "#1e2050"; c.fillRect(-900, -900, 2900, 3800); const q = p.azar("estels"); c.fillStyle = "#fff"; for (let i = 0; i < 40; i++) { p.circulo(c, q.entre(0, 1080), q.entre(560, 1250), q.entre(2, 5)); c.fill(); } c.fillStyle = "#2f5a4a"; c.fillRect(-900, 1700, 2900, 1400); casa(c, 150, 1720, 0.85, 0); const g = 1 + 0.05 * w; c.fillStyle = "rgba(255,226,120,0.2)"; p.circulo(c, 890, 1560, 330 * g); c.fill(); casa(c, 890, 1720, 0.85, 1); const u = p.rango(t, f.en("if"), VEI + 0.3), x = p.mezcla(230, 690, u); sombra(c, x, 2016, 150); polvo(c, x - 40, 2010, 130, (t * 1.6) % 1, { dir: -1 }); gente(c, TEOP, { x, suelo: 2010, alto: 760, pose: "corre", cara: "susto", mira: 1, t }); letrero(c, 540, 850, "GO.", 170, { fondo: "#8fe05c", k: entra(t, CLAR + 0.1), ang: 0.03 });
  });
}
