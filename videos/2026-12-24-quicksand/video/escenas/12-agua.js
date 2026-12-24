// «The water comes back in. And the sand lets go.» El agua baja entre los granos como un tobogán; se sueltan de las manos, se ponen flotador y bailan; la bota queda libre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bota, granito, texto } from "../comun.js";
import { CERCO } from "./05-pie.js";
const f = voz.frase(12);
export const empieza = "the@12", AGUA = f.en("water"), SUELTA = f.en("lets");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, AGUA - 0.1, SUELTA)), g = p.llega(p.rango(t, SUELTA, SUELTA + 0.5)), Y = p.mezcla(420, 2300, u), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1120, zoom: p.recorrido([[f.desde, 1.18], [SUELTA, 1.06], [f.hasta + 0.5, 1]])(t) }, () => {
    c.fillStyle = "#d9a656"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#5cc3ea"; c.beginPath(); c.moveTo(-900, -900); c.lineTo(2000, -900); c.lineTo(2000, Y); for (let i = 20; i >= -8; i--) c.lineTo(i * 100, Y + 46 * Math.sin(i * 1.1 + t * 8)); c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,0.55)"; for (let i = 0; i < 22; i++) { const q = (t * 0.7 + ((i * 0.618) % 1)) % 1, y = Y - 60 - q * 1700; p.circulo(c, 40 + ((i * 197) % 1000) + 20 * Math.sin(t * 4 + i), y, 10 + (i % 4) * 7); c.fill(); }
    bota(c, 540 + 8 * w, 1230 - 190 * g, 1.05, t, { pierna: 1300, cara: g > 0.3 ? "feliz" : "susto", ang: 0.05 * w }); e.objeto(c, (c) => CERCO.forEach(([x, y], i) => { const a = Math.atan2(y - 1250, x - 570), R = p.mezcla(0.72, 1.45, g); granito(c, 575 + (x - 570) * R + 16 * g * Math.sin(t * 6 + i), 1260 + (y - 1250) * R + 18 * g * Math.cos(t * 7 + i), 76, t, i, { cara: u > 0.6 ? "feliz" : "malo", manos: g > 0 ? 0 : 1, ang: g > 0 ? 0.3 * Math.sin(t * 7 + i) : a + Math.PI / 2 - (Math.sin(a) > 0 ? Math.PI : 0) }); }));
  });
}
