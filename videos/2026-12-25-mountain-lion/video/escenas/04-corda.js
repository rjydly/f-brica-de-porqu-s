// «You’d be the string.» Nora corre con un hilo rojo atado a la cintura; detrás, el puma, encantado, con la misma cara que el gatito.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, gente, monte, polvo, puma, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you'd@4", HILO = f.en("string");
export function pinta(c, t) {
  const b = 24 * Math.abs(Math.sin(t * 13)), x = 780, w = Math.sin(t * 15);
  p.pantalla(c, { x: 540, y: 1200 + 6 * w, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    monte(c, t, { corre: 1 }); sombra(c, 260, 1990, 300); polvo(c, 60, 1980, 260, (t * 2.4) % 1, { dir: -1, color: "#f4d8a8" }); puma(c, 230 + 20 * Math.sin(t * 5), 1975 - 34 * Math.abs(Math.sin(t * 7.5)), 0.98, t, { corre: 1, boca: "risa", cejas: 0.3, miraX: 0.9 }); sombra(c, x, 1996, 160); const r = gente(c, NORA2, { x, suelo: 1990 - b, alto: 820, pose: "corre", ritmo: 1.7, cara: "grito", mira: -0.9, t }), [a, d] = r.pecho; for (const [col, W] of [["#1f1b3d", 26], ["#ff4f6a", 13]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = c.lineJoin = "round"; c.beginPath(); for (let i = 0; i <= 14; i++) c.lineTo(a - 40 - i * 17, d + 110 + 26 * Math.sin(i * 0.8 + t * 16) * i / 14); c.stroke(); } void HILO;
  });
}
