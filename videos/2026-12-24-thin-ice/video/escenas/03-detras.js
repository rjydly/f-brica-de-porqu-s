// «But that ice has never held you. The ice behind you just did.» El hielo de delante se cuartea solo; la cámara vuelve atrás y las huellas se encienden en verde una a una.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, corte, enAgua, flecha, grieta, huellas, nieve, texto } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", NUNCA = f.en("never"), DETRAS = f.en("behind"), SI = f.en("did");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, DETRAS - 0.5, DETRAS + 0.05)), z = 5 * p.latido(t, NUNCA + 0.1, 0.25);
  p.pantalla(c, { x: p.mezcla(850, 260, v) + z * Math.sin(t * 80), y: 990, zoom: p.recorrido([[f.desde, 1.05], [NUNCA, 1.22], [DETRAS - 0.4, 1.22], [DETRAS + 0.1, 1.08], [f.hasta + 0.3, 1.16]])(t) }, () => {
    corte(c, t, { dentro: (c) => enAgua(c, t, { cara: t < DETRAS - 0.2 ? "susto" : t < SI ? "duda" : "contento", mira: p.mezcla(1, -1, v), giro: p.mezcla(0.06, -0.06, v), manoD: v < 0.5 ? undefined : [620, 1040], manoI: v < 0.5 ? undefined : [400, 1010] }) });
    huellas(c, 300, HIELO + 18, 9, 9 * p.rango(t, DETRAS, SI + 0.35)); for (let i = 0; i < 6; i++) grieta(c, 780 + i * 90, HIELO + 6 + (i % 2) * 14, 190 + i * 12, [0.18, -0.02, 0.24, 0.05, 0.16, 0][i], p.rango(t, NUNCA - 0.15 + i * 0.05, NUNCA + 0.25 + i * 0.05), { semilla: 20 + i, w: 11, color: "#2f6fa8" });
    if (t > NUNCA) for (let i = 0; i < 3; i++) { const u = p.rango(t, NUNCA + i * 0.14, NUNCA + 0.8 + i * 0.14); if (u > 0 && u < 1) { c.save(); c.translate(860 + i * 130, HIELO + GROS(u)); c.rotate(u * 2 * (i % 2 ? 1 : -1)); c.globalAlpha *= 1 - u; e.pieza(c, (g) => p.poligonoRedondo(g, [[-34, -18], [30, -14], [36, 20], [-24, 18]], 5), "#dff2ff"); c.restore(); } }
    flecha(c, 300, 850, 300, Math.PI, "#21c063", { k: p.rebota(p.rango(t, SI - 0.1, SI + 0.18)) });
  });
  nieve(c, t);
}
const GROS = (u) => 90 + 500 * u * u;
