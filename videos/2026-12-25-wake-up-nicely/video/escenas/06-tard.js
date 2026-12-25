// «The sound took four hours to get there. So as an alarm clock, it’s also late.» La onda, con maleta y sudada, llega andando sobre el mar; el jefe mira el reloj.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { POLICIA, gente, gorra, isla, letrero, mar, onda, reloj, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", CUATRO = f.en("four"), TARDE = f.en("late");
export function pinta(c, t) {
  const u = p.rango(t, f.desde - 0.2, f.en("so") + 0.1), x = p.mezcla(120, 300, u), n = u >= 1, w = Math.sin(t * 6), h = 4 * p.suaviza(p.rango(t, f.desde + 0.1, CUATRO + 0.5));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [CUATRO, 1], [f.en("so"), 1.03], [f.hasta + 0.4, 1.1]])(t) }, () => {
    mar(c, t, { a: "#ffd0b0", b: "#ffe2c8", y: 1640 }); isla(c, 820, 1960, 0.9, t); sombra(c, 830, 1915, 130); const r = gente(c, POLICIA, { x: 830, suelo: 1910, alto: 760, pose: "jarras", cara: n ? "enfado" : "duda", mira: -0.9, giro: 0.02 * w, t }); gorra(c, r); onda(c, x, 1960 - (n ? 0 : 16 * Math.abs(w)), 0.98, t, { anda: n ? 0 : 1, maleta: 1, boca: n ? "risa" : "o", cejas: -0.7, mira: 0.8, brazo: n ? [-190, -400 + 26 * w] : [-170, -100 + 20 * w] }); c.fillStyle = "#8fdcff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 5; for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; p.ovalo(c, x - 130 + i * 120, 1600 - 60 * Math.sin(q * 3.1) - 20, 11, 17); c.fill(); c.stroke(); } if (t < TARDE - 0.25) { reloj(c, 330, 880, 120, 8 + h, t); letrero(c, 670, 880, `+${Math.floor(h)} h`, 130, { fondo: "#ffd23f", k: 1 + 0.1 * p.latido(h % 1, 0, 0.2) }); } else { letrero(c, 540, 880, "LATE", 170, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, TARDE - 0.25, TARDE)), ang: -0.05 }); }
  });
}
