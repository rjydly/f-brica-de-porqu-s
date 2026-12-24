// «Any other night, it doesn’t matter. Tonight, it does.» La chispa saluda tan pequeñita; en «tonight» se gira y tiene detrás la nube de gas entera: se relame.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { chispa, cocina, gas, texto, tiembla, tufo } from "../comun.js";
const f = voz.frase(4);
export const empieza = "any@4", HOY = f.en("tonight"), SI = f.en("does");
export function pinta(c, t) {
  const h = p.rebota(p.rango(t, HOY - 0.05, HOY + 0.3)), mal = t > HOY, w = Math.sin(t * 9), [dx, dy] = tiembla(t, SI, 0.4, 20);
  p.pantalla(c, { x: 540 + dx, y: 1020 + dy, zoom: p.recorrido([[f.desde, 1.3], [HOY - 0.1, 1.38], [HOY + 0.2, 1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    cocina(c, t, { luz: mal ? 0 : 0.9, boton: false }); if (mal) { gas(c, 540, 930, 2.15 * h, t, { boca: "risa", miraY: 0.8, cejas: 1 }); tufo(c, 540, 1300, t, { n: 7, ancho: 900, alto: 420 }); }
    chispa(c, 540 + (mal ? 0 : 90 * Math.sin(t * 4)), (mal ? 1420 : 1400) - 60 * Math.abs(w), mal ? 0.62 + 0.3 * p.rango(t, SI - 0.1, SI + 0.3) : 0.74, t, { boca: mal ? (t > SI ? "risa" : "o") : "feliz", miraY: mal ? -1 : 0, mira: mal ? 0 : w });
    if (!mal) for (let i = 0; i < 3; i++) { const u = ((t - f.desde) * 0.9 + i / 3) % 1; texto(c, 700 + 60 * Math.sin(i * 2 + t * 3), 1250 - 330 * u, "♪", 90, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * u) }); }
  });
}
