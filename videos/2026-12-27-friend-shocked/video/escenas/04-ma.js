// «And why don't they just let go? They can't.» La mano de Teo, con cara, intenta abrir los dedos del cable y no puede.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, maTossuda, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", SOLTAR = f.en("go"), NO = f.en("can't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SOLTAR, 1.05], [NO, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#8fe0b0", "#80d8a4", 1500); const n = t > f.en("they", 2) - 0.05, k = p.latido(t, NO, 0.3), F = n ? 0 : Math.max(0, Math.sin(t * 7)), z = 7 * Math.sin(t * 60); maTossuda(c, 610 + z, 1560, 1.35 + 0.05 * k, t, { obre: F, boca: n ? "mal" : F > 0.5 ? "raya" : "o", cejas: n ? -0.9 : 0.8, mira: 0.8 }); for (let i = 0; i < 5; i++) { const q = (t * 1.5 + i / 5) % 1; c.fillStyle = "#6ac4f5"; p.circulo(c, 210 + i * 70 - 60 * q, 1270 - 130 * Math.sin(q * 3.1), 15); c.fill(); } letrero(c, 540, 850, n ? "it CAN'T open" : "let go!!", n ? 124 : 150, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? NO - 0.15 : SOLTAR - 0.25), ang: 0.03 });
  });
}
