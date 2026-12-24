// «Touch it first. The door, and the knob.» La mano, con cara de miedo, se acerca temblando a la puerta... toca: toc; luego al pomo, que la mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cuarto, estallido, ojos } from "../comun.js";
const f = voz.frase(2);
export const empieza = "touch@2", TOCA = f.en("door"), POMO = f.en("knob");
export function mano(c, x, y, s, t, { ang = 0, boca = "mal", manga = "#7a9bff" } = {}) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.caja(c, -110, 170, 220, 900, 50, manga); e.caja(c, -122, 150, 244, 90, 30, "#dfe8ff"); for (let i = 0; i < 4; i++) e.caja(c, -128 + i * 66, -230 + [30, 0, 8, 40][i], 60, 250, 30, "#ffd2b0"); e.caja(c, -132, -60, 264, 250, 70, "#ffd2b0"); c.save(); c.translate(126, 70); c.rotate(0.7); e.caja(c, -34, -150, 66, 180, 32, "#ffd2b0"); c.restore(); ojos(c, 0, 30, 0.95, t, { boca, miraY: -1 }); c.restore(); }); }
export function pinta(c, t) {
  const A = p.suaviza(p.rango(t, f.desde - 0.2, TOCA)), B = p.suaviza(p.rango(t, TOCA + 0.25, POMO)), te = 9 * Math.sin(t * 38) * (1 - p.rango(t, TOCA - 0.1, TOCA)), x = p.mezcla(p.mezcla(760, 400, A), 760, B) + te, y = p.mezcla(p.mezcla(1950, 1180, A), 1500, B) - 60 * Math.sin(Math.PI * B), v = p.suaviza(p.rango(t, TOCA + 0.2, POMO));
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1], [TOCA, 1.12], [POMO, 1.16], [f.hasta + 0.4, 1.28]])(t) }, () => {
    c.fillStyle = "#c98a52"; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = "#8a5630"; c.lineWidth = 26; c.strokeRect(-60, 560, 760, 700); c.strokeRect(-60, 1400, 760, 900); c.fillStyle = "#b87a45"; for (let i = 0; i < 9; i++) c.fillRect(40 + i * 74, 620 + (i % 3) * 40, 9, 500); e.objeto(c, (c) => { e.caja(c, 760, 1050, 190, 480, 40, "#e8b04a"); e.bola(c, 855, 1200, 118, "#ffc93c"); }); ojos(c, 855, 1185, 0.95, t, { mira: -1, miraY: 0.6, boca: v > 0.9 ? "o" : "raya", cejas: 0 }); mano(c, x, y, 0.94, t, { ang: -0.12 + 0.03 * Math.sin(t * 9) }); estallido(c, 400, 1000, 300, p.rango(t, TOCA, TOCA + 0.2), "#fff"); estallido(c, 850, 1240, 300, p.rango(t, POMO, POMO + 0.2), "#fff");
  });
}
