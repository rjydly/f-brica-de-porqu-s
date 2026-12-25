// «I know. It’s the pedal for stopping. It’s literally its job.» El pedal del freno, con corbata y maletín, enseña su currículum, dolido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, pedal, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", PARAR = f.en("stopping"), TRABAJO = f.en("job");
export function pinta(c, t) {
  const g = t > f.en("literally") - 0.2, w = Math.sin(t * 6), k = p.rebota(p.rango(t, f.en("literally") - 0.2, f.en("literally")));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [PARAR, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, "#fff0c9", "#ffe8b0", 1550); c.fillStyle = "#e0a878"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 400, 2004, 230); pedal(c, 400, 1790 - 8 * Math.abs(w), 1.75, t, { boca: g ? "mal" : "feliz", cejas: g ? -0.8 : 0.3, mira: g ? 0.6 : 0.3 * w }); e.objeto(c, (c) => { p.poligono && e.pieza(c, (h) => p.poligono(h, [[374, 1846], [426, 1846], [416, 1886], [444, 1970], [400, 2010], [356, 1970], [384, 1886]]), "#3f6fd9"); tira(c, [180, 1720, 110, 1800, 120, 1890], 36, "#ff5c5c"); e.caja(c, 30, 1890, 190, 130, 18, "#8a5a34"); e.caja(c, 98, 1866, 54, 28, 8, "#6a4424"); tira(c, [620, 1700, 700, 1680, 730, 1620 + 14 * w], 36, "#ff5c5c"); }); c.save(); c.translate(800, 1450 + 12 * w); c.rotate(0.06); c.scale(k || 0.001, k || 0.001); e.objeto(c, (c) => e.caja(c, -190, -260, 380, 480, 12, "#fff")); texto(c, 0, -190, "RESUME", 66, { color: "#1f1b3d" }); texto(c, 0, -100, "job:", 50, { color: "#8a92ab" }); texto(c, 0, -30, "stopping", 66, { color: "#e8334f" }); texto(c, 0, 60, "since:", 50, { color: "#8a92ab" }); texto(c, 0, 130, "always", 66, { color: "#e8334f" }); c.restore(); letrero(c, 540, 870, t > TRABAJO - 0.2 ? "one job!" : g ? "excuse me?" : "hi, I stop things", t > TRABAJO - 0.2 ? 140 : 100, { k: p.rebota(p.rango(t, t > TRABAJO - 0.2 ? TRABAJO - 0.2 : g ? f.en("literally") : PARAR - 0.4, (t > TRABAJO - 0.2 ? TRABAJO - 0.2 : g ? f.en("literally") : PARAR - 0.4) + 0.2)), ang: -0.03 });
  });
}
