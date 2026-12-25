// «And stay there. The first wave may not be the biggest. It has sisters.» Tres olas en fila: la pequeña con lazo, la mediana, y la enorme que tapa todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ola, letrero, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", PRIMERA = f.en("first"), GRANDE = f.en("biggest"), HERMANAS = f.en("sisters");
export function pinta(c, t) {
  const a = p.llega(p.rango(t, f.desde - 0.35, f.desde + 0.6)), b = p.suaviza(p.rango(t, GRANDE - 0.3, GRANDE + 0.2)), d = p.suaviza(p.rango(t, HERMANAS - 0.3, HERMANAS + 0.15)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [GRANDE, 1.02], [f.hasta + 0.4, 1]])(t) }, () => {
    c.fillStyle = "#ffcf8f"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffb86a"; p.circulo(c, 540, 1300, 520); c.fill(); if (d > 0) ola(c, 560, p.mezcla(3000, 2060, d) + 8 * w, 1.42, t, { col: "#1f6fae", mira: -0.3, boca: "risa", cejas: 0 }); if (b > 0) ola(c, p.mezcla(1500, 800, b), 2080 + 8 * Math.sin(t * 5 + 1), 0.82, t, { col: "#2f8fcc", mira: -0.6, boca: "feliz", cejas: 0 }); c.save(); const x = p.mezcla(-400, p.mezcla(540, 270, b), a); ola(c, x, 2100 + 8 * Math.sin(t * 5 + 2), p.mezcla(0.95, 0.56, b), t, { col: "#5fc0ee", mira: b > 0.5 ? 0.7 : 0, boca: b > 0.5 ? "feliz" : "listo", cejas: 0 }); c.restore(); if (t > PRIMERA - 0.1 && b < 0.3) texto(c, 540, 900, "#1", 230, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, PRIMERA - 0.1, PRIMERA + 0.1)) }); c.fillStyle = "#2f9fd8"; c.fillRect(-900, 2060, 2900, 900);
  });
}
