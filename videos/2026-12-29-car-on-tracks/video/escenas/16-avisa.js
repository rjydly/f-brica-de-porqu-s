// «You call, and they can warn the trains.» El teléfono avisa; el tren frena y se queda parado, lejos del coche.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, movil, camp, trenL, cotxe, texto, polvo, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "you@16", TRUCA = f.en("call"), AVISA = f.en("warn"), TRENS = f.en("trains");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { fondo(c, "#8fc3ff", "#84baf8"); const v = 6 * Math.sin(t * 40); movil(c, 540 + v, 1520, 1.7, t, { ang: 0.03 * w, dentro: (c) => { c.fillStyle = "#2f6fd0"; c.fillRect(-140, -250, 280, 500); texto(c, 0, -110, "1-800...", 66, { color: "#fff" }); for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(255,255,255," + (0.4 + 0.5 * Math.sin(t * 8 - i)) + ")"; p.circulo(c, -44 + i * 44, 0, 13); c.fill(); } e.bola(c, 0, 140, 50, "#ff3b4e"); } }); letrero(c, 540, 850, "hello??", 146, { fondo: "#fff", k: entra(t, TRUCA - 0.05), ang: -0.03 }); return; } camp(c, t); c.fillStyle = "#565c86"; c.fillRect(-900, 1960, 2900, 26); const u = p.llega(p.rango(t, f.en("and") - 0.1, TRENS + 0.1)); trenL(c, p.mezcla(1050, 560, u), 1970, 0.85, t * (1 - u), 2); cotxe(c, 230, 1990, 0.56, { fum: 1, t }); if (u < 1) for (let i = 0; i < 5; i++) polvo(c, 640 + i * 90, 1970, 90, (t * 2 + i / 5) % 1); letrero(c, 540, 850, "it STOPS", 156, { fondo: "#8fe05c", k: entra(t, AVISA), ang: 0.03 });
  });
}
