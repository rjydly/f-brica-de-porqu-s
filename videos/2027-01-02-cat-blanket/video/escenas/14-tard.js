// «Morning. You're late. You grab your keys, and the box is empty.» Nora corre con las llaves; la caja está vacía.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NORAH, pati, caixa, claus, sombra, texto, rayas, rot } from "../comun.js";
const f = voz.frase(14);
export const empieza = "morning@14", TARD = f.en("late"), CLAUS = f.en("keys"), BUIDA = f.en("empty");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BUIDA - 0.4, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { const x = (t - f.desde) * 620; pati(c, t, { dia: 1, x, y: 1920 }); c.fillStyle = "#ffd23f"; p.circulo(c, 210, 1130, 84); c.fill(); rayas(c, t, { y0: 1250, y1: 1980, n: 9, dir: -1, color: "rgba(255,255,255,0.7)" }); sombra(c, 520, 2096, 190); const K = t > CLAUS - 0.25, h = gente(c, NORAH, { x: 520, suelo: 2090, alto: 1020, pose: "corre", cara: "grito", mira: 0.9, t, sudor: true, ...(K ? { manoD: [790, 1520] } : {}) }); if (K) claus(c, h.manoD[0] + 14, h.manoD[1] - 4, 1.3 * entra(t, CLAUS - 0.25), t); }
    else { pati(c, t, { dia: 1, y: 1920 }); sombra(c, 760, 2090, 290); const k = 1; caixa(c, 760, 2080, 0.96 * k, t, { palla: 1, neuT: 0.8 }); sombra(c, 240, 2110, 160); gente(c, NORAH, { x: 240, suelo: 2104, alto: 930, pose: ["quieto", "cabeza", p.rango(t, BUIDA - 0.1, BUIDA + 0.2)], cara: "susto", mira: 0.8, miraY: 0.5, t }); if (t > BUIDA - 0.1) texto(c, 760, 1440 + 14 * Math.sin(t * 5), "?!", 210, { color: "#ffd23f", contorno: "#1f1b3d", k: entra(t, BUIDA - 0.1) }); }
    rot(c, t, [[f.desde, "MORNING", "#ffd23f"], [TARD - 0.1, "you're LATE", "#ff3b4e", "#fff"], [CLAUS - 0.15, "KEYS!"], [BUIDA - 0.15, "EMPTY?"]]);
  });
}
