// «Two. Cookies.» El 2 aterriza; un bote con diez galletas con cara que saludan y rebotan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bote, estallido, galleta, rayos, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(8);
export const empieza = "two@8", COOKIES = f.en("cookies");
export const SITIOS = [[-130, -80], [10, -90], [140, -80], [-70, -210], [70, -215], [-150, -330], [0, -335], [150, -325], [-75, -455], [80, -460]].map(([x, y]) => [x, y - 90]);
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, COOKIES - 0.12, COOKIES + 0.12)), ya = t > COOKIES - 0.12, k2 = p.rebota(p.rango(t, f.desde, f.desde + 0.16)), g = p.suaviza(p.rango(t, COOKIES - 0.3, COOKIES)), [a, b] = tiembla(t, COOKIES, 0.35, 22), w = Math.sin(t * 8);
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1.04], [COOKIES, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    rayos(c, t, "#ff9d6b", "#ffab7c"); c.fillStyle = "#e07a4a"; c.fillRect(-900, 1800, 2900, 1400); if (g < 1) texto(c, 540, 1150 - 700 * g, "2", 460, { color: "#fff", contorno: "#1f1b3d", k: k2 * (1 - 0.5 * g) }); if (ya) { sombra(c, 540, 1846, 330); c.save(); c.translate(540, 1840); c.rotate(0.02 * w); bote(c, 0, 0, 1.24 * k, (c) => e.objeto(c, (c) => SITIOS.forEach(([x, y], i) => galleta(c, x, y - 26 * Math.abs(Math.sin(t * 8 + i * 1.7)), 72, t, { i, cara: "risa", ang: 0.16 * Math.sin(t * 7 + i) }))), { tapaY: 60 * Math.abs(Math.sin(t * 8)) }); c.restore(); estallido(c, 540, 1400, 700, p.rango(t, COOKIES - 0.1, COOKIES + 0.1), "#fff"); }
  });
}
