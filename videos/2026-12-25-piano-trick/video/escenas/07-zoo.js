// «This is real. In nineteen seventy-five, researchers asked students to help out for one day at the zoo. Seventeen percent said yes.» Un mono con carpeta; seis estudiantes, y solo una levanta la mano.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { clase, fondo, letrero, mono, rayos, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "this@7", REAL = f.en("real"), ZOO = f.en("zoo"), DIEZ = f.en("seventeen");
export function pinta(c, t) {
  const n = t > ZOO + 0.35, w = Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [REAL, 1.02], [f.en("researchers"), 1.06], [ZOO, 1.1], [ZOO + 0.35, 1.04], [DIEZ, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { rayos(c, t, "#a5e0b0", "#98d8a5", 1600); c.fillStyle = "#5cb870"; c.fillRect(-900, 1930, 2900, 900); e.objeto(c, (c) => { for (const x of [40, 960]) e.caja(c, x - 40, 1060, 120, 900, 16, "#8a5a34"); e.caja(c, -60, 1000, 1200, 150, 24, "#a86c42"); }); c.fillStyle = "#ffe27a"; c.font = e.letra("fuerte", 120); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ZOO", 540, 1080); sombra(c, 540, 1996, 230); mono(c, 540, 1990 - 16 * Math.abs(w), 1.25, t, { mira: 0.7 * w, boca: "feliz", cejas: 0 }); if (t > f.en("nineteen") - 0.1) letrero(c, 540, 870, t > ZOO - 0.5 ? "one day only" : "1975", t > ZOO - 0.5 ? 110 : 140, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > ZOO - 0.5 ? ZOO - 0.5 : f.en("nineteen") - 0.1, (t > ZOO - 0.5 ? ZOO - 0.5 : f.en("nineteen") - 0.1) + 0.2)), ang: -0.03 }); return; } fondo(c, "#ffe0b8", "#ffd9aa", 1420, "#d9a066"); clase(c, t, (i) => i === 1 && t > DIEZ - 0.1, (i) => ({ cara: i === 4 ? "dormido" : "duda" })); letrero(c, 540, 870, "17%", 170, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, DIEZ - 0.15, DIEZ + 0.05)), ang: -0.04 });
  });
}
