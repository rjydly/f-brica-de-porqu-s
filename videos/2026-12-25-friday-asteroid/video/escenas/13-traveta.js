// «And here’s my favorite part. Earth is going to bend its path. It comes to scare us, and it leaves with a limp.» Apofis llega chulo; la Tierra saca el pie; él sale rodando y se va cojeando, con tirita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { apofis, espacio, estallido, letrero, tierra, tiembla, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", DOBLA = f.en("bend"), SUSTO = f.en("scare"), COJEA = f.en("limp");
export function pinta(c, t) {
  const T = f.en("path"), [dx, dy] = tiembla(t, T, 0.45, 32), w = Math.sin(t * 5), n = t > f.en("leaves") - 0.2, pie = p.suaviza(p.rango(t, DOBLA - 0.2, DOBLA + 0.1)) * (n ? 0 : 1), u = p.rango(t, f.desde, T), v = p.rango(t, T, T + 0.7);
  let x, y, op; if (!n && t < T) { x = p.mezcla(930, 720, u); y = 1530 - 14 * Math.abs(Math.sin(t * 10)); op = { piernas: 2, mira: -0.8, boca: "risa" }; } else if (!n) { x = p.mezcla(720, 800, v); y = 1530 - 420 * Math.sin(Math.PI * v) + 60 * v; op = { ang: -9.42 * v, boca: "o", cejas: -0.9 }; } else { const q = p.rango(t, f.en("leaves") - 0.2, f.hasta + 0.5); x = p.mezcla(720, 960, q); y = 1530 - 24 * Math.abs(Math.sin(t * 6)); op = { piernas: 3, ang: 0.13 * Math.sin(t * 6), boca: "mal", cejas: -0.9, mira: 0.8, tirita: 1 }; }
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.04], [DOBLA, 1], [SUSTO, 1.04], [COJEA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    espacio(c, t); c.fillStyle = "#5a4fa8"; c.fillRect(-900, 1830, 2900, 1500); tierra(c, 280, 1530, 230, t, { ang: 0.03 * w, boca: t > T ? "risa" : "feliz", mira: t > DOBLA && t < T ? 0 : 0.8, cejas: t > DOBLA ? 0.6 : 0 }); tira(c, [230, 1740, 220, 1830], 50, "#2f7fd0"); e.objeto(c, (c) => e.caja(c, 170, 1806, 120, 54, 22, "#ff5c5c")); tira(c, [340, 1740, 340 + 120 * pie, 1790 + 20 * pie, 350 + 260 * pie, 1826], 50, "#2f7fd0"); e.objeto(c, (c) => { c.save(); c.translate(350 + 270 * pie, 1832); c.rotate(-0.7 * pie); e.caja(c, -50, -28, 130, 54, 22, "#ff5c5c"); c.restore(); }); apofis(c, x, y, 190, t, op); estallido(c, 690, 1720, 360, p.rango(t, T - 0.03, T + 0.22), "#ffe04a"); if (t > T - 0.05 && !n) letrero(c, 540, 870, "OOPS", 150, { fondo: "#ffd23f", k: p.rebota(p.rango(t, T - 0.05, T + 0.15)), ang: -0.04 }); else if (t > COJEA - 0.2) letrero(c, 540, 870, "ow. ow. ow.", 116, { k: p.rebota(p.rango(t, COJEA - 0.2, COJEA)), ang: 0.03 });
  });
}
