// «And then, chickens.» El tercer cromo cae de espaldas, da la vuelta... y sale una gallina de ojos rojos que asoma la cabeza fuera del marco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, gallina, texto, tiembla } from "../comun.js";
import { album, cromo, magia, virus } from "./08-cromos.js";
const f = voz.frase(9);
export const empieza = "and@9", GIRA = f.en("chickens");
export function pinta(c, t) {
  const u = p.rango(t, GIRA - 0.3, GIRA + 0.05), ya = u > 0.5, sx = Math.abs(Math.cos(Math.PI * u)), k = p.rebota(p.rango(t, f.desde, f.desde + 0.2)), [a, b] = tiembla(t, GIRA, 0.4, 26), w = Math.sin(t * 7), co = p.latido(t, GIRA + 0.35, 0.3);
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[f.desde, 1.02], [GIRA, 1.1], [f.hasta + 0.6, 1.26]])(t) }, () => {
    album(c, t); cromo(c, 150, 900, 0.8, -0.12, "#c9f07a", "VIRUS", (c) => virus(c, t)); cromo(c, 940, 920, 0.8, 0.12, "#ff9ad0", "MAGIC", (c) => magia(c, t)); c.save(); c.translate(540, 1240); c.rotate(0.03 * w); c.scale(sx * k * 1.25, k * 1.25); e.objeto(c, (c) => { e.caja(c, -230, -330, 460, 660, 30, ya ? "#fffdf2" : "#d8283c"); if (ya) { e.caja(c, -200, -300, 400, 490, 20, "#ffb36b"); texto(c, 0, 258, "CHICKEN", 88, { color: "#1f1b3d" }); } else { e.caja(c, -190, -290, 380, 580, 24, "#ff6b7a"); texto(c, 0, 0, "?", 300, { color: "#fff", contorno: "#7a1426" }); } }); if (ya) gallina(c, -40, 210, 0.84 + 0.04 * co, t, { pico: co, ala: p.rango(t, GIRA, GIRA + 0.1) * (1 - p.rango(t, GIRA + 0.5, GIRA + 0.8)) }); c.restore(); estallido(c, 540, 1200, 700, p.rango(t, GIRA - 0.12, GIRA + 0.1), "#ffffff");
  });
}
