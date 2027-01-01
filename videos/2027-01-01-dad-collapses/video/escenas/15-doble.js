// «And starting right away can double his chances. Even triple them.» Una barra que crece: x1, x2, x3.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, FILLA, cor, texto, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", ARA = f.en("away"), DOBLE = f.en("double"), TRIPLE = f.en("triple");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd0f0", "#86c8ea", 2060, "#5f9fc8"); const a = t < DOBLE - 0.15 ? 0 : p.rebota(p.rango(t, DOBLE - 0.15, DOBLE + 0.15)), b = t < TRIPLE - 0.15 ? 0 : p.rebota(p.rango(t, TRIPLE - 0.15, TRIPLE + 0.15)); [[210, 260, 1, "#8d95b3", "1x"], [540, 520, a, "#ffd23f", "2x"], [870, 780, b, "#2fae6b", "3x"]].forEach(([x, h, k, col, s], i) => { if (k <= 0) return; const H = h * k + 6 * Math.sin(t * 4 + i); e.objeto(c, (c) => e.caja(c, x - 120, 2060 - H, 240, H, 24, col)); if (i) cor(c, x, 2060 - H + 130, 0.36 * (1 + 0.08 * Math.sin(t * 8 + i))); texto(c, x, 2060 - 70, s, 120, { color: "#fff", contorno: "#1f1b3d" }); }); gente(c, FILLA, { x: 210, suelo: 1800 + 6 * Math.sin(t * 4), alto: 520, pose: t > DOBLE ? "arriba" : "quieto", cara: t > DOBLE ? "feliz" : "listo", mira: 0.6, t }); letrero(c, 540, 850, t > TRIPLE - 0.2 ? "or TRIPLE" : t > DOBLE - 0.2 ? "DOUBLE the chances" : "RIGHT AWAY", t > TRIPLE - 0.2 ? 166 : t > DOBLE - 0.2 ? 94 : 150, { fondo: t > TRIPLE - 0.2 ? "#8fe05c" : t > DOBLE - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > TRIPLE - 0.2 ? TRIPLE - 0.15 : t > DOBLE - 0.2 ? DOBLE - 0.15 : ARA - 0.3), ang: 0.03 });
  });
}
