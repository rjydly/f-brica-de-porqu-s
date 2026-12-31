// «So the closest door is behind you. Four. Three. Two. One.» Nora gatea hacia atrás por debajo del humo, contando asientos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, cabina, seient, fum, exit, sombra, letrero, flecha } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", PORTA = f.en("door"), DARRERE = f.en("behind"), Q4 = f.en("Four"), Q3 = f.en("Three"), Q2 = f.en("Two"), Q1 = f.en("One");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > Q4 - 0.1; cabina(c, t, { x: n ? -900 * p.rango(t, Q4, FIN) : 0, fosc: 0.3 }); const F = [Q4, Q3, Q2, Q1], i = F.filter((q) => t > q - 0.1).length; if (n) { for (let j = 0; j < 4; j++) { const d = j - (i - 1) - p.suaviza(p.rango(t, F[Math.min(3, i - 1)] + 0.1, (F[i] ?? FIN) - 0.1)); const X = 330 - d * 420; if (X < -300 || X > 1400) continue; seient(c, X, 1980, 1.25, j < i ? "#ffd23f" : "#3f6fd8"); } fum(c, t, 1330); const s = 14 * Math.sin(t * 9); sombra(c, 700, 2126, 200); gente(c, JO, { x: 700, suelo: 2120, alto: 900, pose: "agachado", cara: "listo", mira: -0.8, giro: -0.05, t, manoI: [500 + s, 1830] }); const z = F[i - 1]; letrero(c, 540, 850, String(5 - i), 200, { fondo: i === 4 ? "#8fe05c" : "#ffd23f", k: entra(t, z - 0.1), ang: i % 2 ? 0.04 : -0.04 }); return; } fum(c, t, 1330); exit(c, 170, 1500, 0.8); sombra(c, 620, 2126, 200); const m = t > DARRERE - 0.1; gente(c, JO, { x: 620, suelo: 2120, alto: 940, pose: "agachado", cara: m ? "listo" : "duda", mira: m ? -0.9 : 0.8, t }); if (m) flecha(c, 420, 1500, 130 + 16 * Math.sin(t * 7), 3.1416, "#ffd23f", { ancho: 90, k: entra(t, DARRERE - 0.1) }); letrero(c, 540, 850, m ? "BEHIND you" : "closest DOOR", m ? 146 : 124, { fondo: m ? "#8fe05c" : "#fff", k: entra(t, m ? DARRERE - 0.1 : PORTA - 0.2), ang: 0.03 });
  });
}
