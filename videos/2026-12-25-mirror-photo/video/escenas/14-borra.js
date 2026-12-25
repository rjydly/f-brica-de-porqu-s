// «Send this to the friend who always says: delete that one.» Lola huye con el móvil en alto; Iris, detrás, con los brazos por delante: «DELETE IT!».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, bano, bocadillo, gente, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", SIEMPRE = f.en("always"), BORRA = f.en("delete");
export function pinta(c, t) {
  const w = Math.sin(t * 6), v = (t * 900) % 700, a = 40 * Math.sin(t * 3);
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.1], [SIEMPRE, 1], [f.hasta + 0.6, 1.06]])(t) }, () => {
    c.fillStyle = "#a8d8ff"; c.fillRect(-900, -900, 2900, 3700); e.objeto(c, (c) => { for (let i = -1; i < 4; i++) { const X = i * 700 - v; e.caja(c, X, 1000, 260, 330, 16, "#fff"); e.caja(c, X + 30, 1030, 200, 270, 10, ["#ffb52e", "#ff8fa6", "#8fe05c", "#b48bff", "#ffb52e"][(i + 5 + Math.floor((t * 900) / 700)) % 5]); e.caja(c, X + 380, 1240, 180, 560, 14, "#c98a52"); } }); c.fillStyle = "#d98a5a"; c.fillRect(-900, 1800, 2900, 1500); sombra(c, 780, 1996, 170); sombra(c, 260 + a, 1996, 170); polvo(c, 660, 1990, 180, (t * 2.4) % 1, { dir: -1 }); const r = gente(c, LOLA, { x: 780, suelo: 1990, alto: 900, pose: "corre", cara: "feliz", mira: 0.7, ritmo: 1.3, t }); e.objeto(c, (c) => { const [x, y] = r.manoI; c.save(); c.translate(x + 4, y - 50); c.rotate(0.15 * w); e.caja(c, -52, -110, 104, 200, 20, "#1f1b3d"); c.fillStyle = "#8fd0ff"; c.fillRect(-36, -90, 72, 150); e.pieza(c, (g) => p.ovalo(g, 0, -14, 28, 36), "#c9975a", { grosor: 5 }); c.restore(); e.bola(c, x, y, 40, "#7d4b32"); }); gente(c, IRIS, { x: 260 + a, suelo: 1990, alto: 920, pose: "corre", cara: "grito", mira: 1, ritmo: 1.4, t: t + 0.2, manoD: [500 + a, 1470], manoI: [470 + a, 1560] }); if (t > BORRA - 0.1) bocadillo(c, 430, 880, "DELETE IT!", 124, p.rebota(p.rango(t, BORRA - 0.1, BORRA + 0.08)), { lado: -1, col: "#ff3b4e", ang: -0.04 + 0.02 * Math.sin(t * 26) });
  });
}
