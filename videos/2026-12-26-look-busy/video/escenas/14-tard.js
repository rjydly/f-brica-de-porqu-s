// «So now you walk fast, because you're late. You sigh, and it's real.» Teo corre de verdad entre torres de papeles y suspira de verdad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEU, papel, pila, pasillo, sombra, rayas, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "so@14", TARD = f.en("late"), SOSPIR = f.en("sigh"), REAL = f.en("real");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1], [TARD, 1.05], [SOSPIR, 1.08], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("you", 2) - 0.05; pasillo(c, t, n ? 0 : 1500, { a: "#d8dcec", b: "#ccd2e4", s: "#8a92ab" }); if (!n) { rayas(c, t, { y0: 1000, y1: 1800, dir: -1 }); const X = 500 + 26 * w, Y = 2060 - 26 * Math.abs(Math.sin(t * 12)); sombra(c, X, 2064, 180); gente(c, TEU, { x: X, suelo: Y, alto: 1040, pose: "camina", ritmo: 2.6, cara: "grito", mira: 0.8, giro: 0.12, t, manoI: [X + 130, 1690], manoD: [X + 200, 1690] }); pila(c, X + 210, 1700, 14, t, 0.9); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; papel(c, X + 100 - 700 * q, 1300 - 200 * Math.sin(q * 3), 0.5, t * 6 + i, t); } letrero(c, 540, 850, "LATE!", 150, { fondo: "#ff4f5c", color: "#fff", k: entra(t, TARD - 0.15), ang: 0.03 }); return; }
    pila(c, 170, 2060, 26, t, 1.1); pila(c, 920, 2060, 30, t, 1.1, 5); sombra(c, 540, 2064, 180); const s = p.suaviza(p.rango(t, SOSPIR - 0.2, SOSPIR + 0.2)); gente(c, TEU, { x: 540, suelo: 2060 + 16 * s, alto: 1020 - 40 * s, pose: "quieto", cara: "triste", miraY: 0.6, giro: 0.08 * s, t }); for (let i = 0; i < 4; i++) { const q = (t * 0.9 + i / 4) % 1; c.fillStyle = "rgba(255,255,255," + 0.9 * (1 - q) * s + ")"; p.nube(c, 620 + 240 * q, 1560 + 30 * Math.sin(q * 6 + i), 110 + 130 * q, 70 + 90 * q); c.fill(); } if (t > REAL - 0.25) letrero(c, 540, 850, "100% real", 134, { fondo: "#8fdcff", k: entra(t, REAL - 0.25), ang: -0.03 });
  });
}
