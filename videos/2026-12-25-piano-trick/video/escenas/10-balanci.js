// «Why? Because you backed down. So now it feels like it’s their turn.» Un balancín: Nora baja y Bruno se queda arriba; ahora le toca a él; señal YOUR TURN.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, gente, letrero, tira, flecha } from "../comun.js";
const f = voz.frase(10);
export const empieza = "why@10", BAJAS = f.en("backed"), TURNO = f.en("turn");
export function pinta(c, t) {
  const u = p.recorrido([[f.desde, -1], [BAJAS - 0.1, -1], [f.en("down") + 0.2, 1], [TURNO, 0.75], [f.hasta + 1, 0.2]])(t), a = -0.24 * u, w = Math.sin(t * 5), X = 540, Y = 1760, L = 350, P = (q) => [X + q * L * Math.cos(a), Y + q * L * Math.sin(a)];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [BAJAS, 1], [TURNO, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#a9dcf7"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 3; i++) { p.ovalo(c, (i * 460 + t * 40) % 1400 - 150, 1000 + i * 90, 130, 40); c.fill(); } c.fillStyle = "#7fc487"; c.fillRect(-900, 1950, 2900, 900); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[X, Y], [X + 130, 1990], [X - 130, 1990]], 20), "#ff9a3d")); const [ax, ay] = P(-1), [bx, by] = P(1); e.objeto(c, (c) => tira(c, [ax - 60 * Math.cos(a), ay - 60 * Math.sin(a), bx + 60 * Math.cos(a), by + 60 * Math.sin(a)], 50, "#4c8dff")); gente(c, NORA, { x: ax + 10, suelo: ay - 16, alto: 580, pose: "quieto", cara: u > 0.5 ? "listo" : "feliz", mira: 0.8, giro: 0.03 * w, t }); gente(c, BRUNO, { x: bx - 10, suelo: by - 16, alto: 600, pose: "quieto", cara: u > 0.4 ? (t > TURNO - 0.3 ? "preocupado" : "susto") : "listo", mira: -0.8, giro: 0.03 * w, t }); if (t > TURNO - 0.25) { flecha(c, 850, 1010 + 20 * Math.abs(w), 120, Math.PI / 2, "#ff5c5c", { ancho: 80 }); letrero(c, 540, 870, "YOUR TURN", 124, { fondo: "#ffd23f", k: p.rebota(p.rango(t, TURNO - 0.25, TURNO - 0.05)), ang: 0.03 }); } else if (t > BAJAS - 0.15) letrero(c, 540, 870, "you gave in", 116, { k: p.rebota(p.rango(t, BAJAS - 0.15, BAJAS + 0.05)), ang: -0.03 });
  });
}
