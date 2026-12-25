// «The pedal will shake. It’s not broken. It’s working.» El pedal tiembla y suda con cinta en la frente y pesas; se ofende y sigue.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, pedal, sombra, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "the@11", TIEMBLA = f.en("shake"), ROTO = f.en("broken"), TRABAJA = f.en("working");
export function pinta(c, t) {
  const v = Math.sin(t * 44) * (t > TIEMBLA - 0.2 ? 9 : 2), w = Math.sin(t * 7), g = t > TRABAJA - 0.3, U = 90 * w;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [TIEMBLA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffd9b8", "#ffcfa6", 1920, "#8a92ab"); sombra(c, 540, 2016, 260); pedal(c, 540 + v, 1870, 1.8, t, { baja: 0.12 + 0.1 * Math.abs(Math.sin(t * 22)), boca: g ? "risa" : t > ROTO - 0.4 ? "mal" : "o", cejas: g ? 0.9 : t > ROTO - 0.4 ? 0.9 : -0.3 }); e.objeto(c, (c) => { e.caja(c, 300 + v, 1530, 480, 56, 18, "#8fdcff"); for (const q of [-1, 1]) { const x = 540 + q * 370 + v, y = 1640 + U * q; tira(c, [540 + q * 230 + v, 1830, x + q * 20, 1820, x, y], 44, "#ff5c5c"); e.caja(c, x - 90, y - 26, 180, 34, 10, "#5a628a"); for (const m of [-1, 1]) e.caja(c, x + m * 88 - 24, y - 66, 48, 112, 12, "#3a4066"); } }); c.fillStyle = "#5cc0ff"; for (let i = 0; i < 7; i++) { const q = (t * 1.2 + i / 7) % 1; p.ovalo(c, 540 + (i - 3) * 90 * (1 + 0.5 * q), 1530 - 90 * q + 420 * q * q, 12, 22); c.fill(); } letrero(c, 540, 870, g ? "WORKING!" : t > ROTO - 0.4 ? "not broken" : "brrrrr", 128, { fondo: g ? "#8fe05c" : "#fff", k: p.rebota(p.rango(t, g ? TRABAJA - 0.3 : t > ROTO - 0.4 ? ROTO - 0.4 : TIEMBLA - 0.2, (g ? TRABAJA - 0.3 : t > ROTO - 0.4 ? ROTO - 0.4 : TIEMBLA - 0.2) + 0.2)), ang: 0.03 * w });
  });
}
