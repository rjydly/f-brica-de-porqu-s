// «Thousands of tiny harpoons. And some of them haven’t fired yet.» La fila pasa revista; el sargento cuenta; uno, impaciente, tiembla en el gatillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { arpon, estallido, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "thousands@4", ARPONES = f.en("harpoons"), AUN = f.en("fired");
export function pinta(c, t) {
  const n = t > AUN - 0.6, w = Math.sin(t * 40), k = p.rebota(p.rango(t, f.desde, f.desde + 0.18));
  p.pantalla(c, { x: n ? 540 : p.mezcla(540, 760, p.rango(t, f.desde, AUN - 0.6)), y: 1130, zoom: n ? p.recorrido([[AUN - 0.6, 1.2], [f.hasta + 0.4, 1.36]])(t) : 0.95 }, () => {
    c.fillStyle = "#c93f8a"; c.fillRect(-900, -900, 3400, 3700); c.fillStyle = "#d64f98"; for (let i = 0; i < 16; i++) { p.circulo(c, ((i * 317) % 2200) - 250, 640 + ((i * 263) % 1300), 130 + (i % 3) * 40); c.fill(); } if (!n) { for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) arpon(c, -120 + i * 200 + (j % 2) * 80, 1150 + j * 270, 0.72, t, { fase: i + j * 2, mira: Math.sin(t * 5 + i) }); letrero(c, 540 + 220 * p.rango(t, f.desde, AUN - 0.6), 800, "x 1,000s", 170, { fondo: "#1f1b3d", color: "#ffe04a", k, ang: -0.04 }); return; } arpon(c, 130, 1700, 1.2, t, { sale: 1, boca: "feliz", cejas: 0, mira: 1 }); arpon(c, 950, 1700, 1.2, t, { sale: 1, boca: "feliz", cejas: 0, mira: -1 }); arpon(c, 540 + 9 * w, 1640, 1.75, t, { boca: "mal", cejas: 1.3, mira: 0.8 * Math.sin(t * 6), alarma: Math.sin(t * 9) > 0 ? 1 : 0 }); });
}
