// «But the elevator can stop at the floor with the fire. And open the doors. Ding.» Dentro, Samir baja: 9, 8, 7… 6; se abren las puertas y la llama saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAM, albornoz, ascensor, letrero, llama, pasillo, sombra, tiembla } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", PARA = f.en("stop"), ABRE = f.en("open"), DING = f.en("ding");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, ABRE, f.en("doors") + 0.15)), N = 9 - Math.floor(2.99 * p.rango(t, f.desde, PARA)), [dx, dy] = tiembla(t, PARA, 0.3, 16), g = t > f.en("doors");
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.08], [PARA, 1], [ABRE, 1.03], [DING, 1.08], [f.hasta + 0.5, 1.2]])(t) }, () => {
    pasillo(c, t, { luz: 0 }); if (a > 0) { c.fillStyle = `rgba(255,140,40,${0.3 * a + 0.06 * Math.sin(t * 9)})`; c.fillRect(-900, -900, 2900, 3700); } ascensor(c, 640, 2030, 0.88, t, { abre: a, num: String(a > 0 ? 6 : N), cejas: g ? -0.6 : 0.4, mira: 0, dentro: (c) => { c.fillStyle = "#ffb86a"; c.fillRect(-250, -740, 500, 740); llama(c, 60, -20, 1.25, t, { brazo: 0, boca: "risa", mira: -0.3 }); } }); if (!g) { c.strokeStyle = "#ffd23f"; c.lineWidth = 0; } if (t > DING - 0.15) letrero(c, 540, 860, "DING!", 150, { fondo: "#ffd23f", k: p.rebota(p.rango(t, DING - 0.15, DING + 0.05)), ang: -0.05 }); sombra(c, 185, 2060, 130); albornoz(c, { x: 185, suelo: 2060, alto: 680, pose: g ? "cabeza" : "quieto", cara: g ? "grito" : "feliz", mira: 0.8, giro: g ? 0.03 * Math.sin(t * 28) : 0.02 * Math.sin(t * 5), t }); void SAM;
  });
}
