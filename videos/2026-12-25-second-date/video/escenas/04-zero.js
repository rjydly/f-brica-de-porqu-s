// «So what did he do? One thing. And you did it zero times.» Marcador de estadio: Samir 9, Teo 0.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TEO, confeti, gente, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", UNA = f.en("one"), CERO = f.en("zero");
export function pinta(c, t) {
  const a = p.rebota(p.rango(t, UNA - 0.1, UNA + 0.15)), b = p.rebota(p.rango(t, CERO - 0.1, CERO + 0.15)), w = Math.sin(t * 6), n = Math.round(9 * p.rango(t, UNA - 0.1, UNA + 0.6));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [UNA, 1], [CERO, 1.06], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, "#2f9a6a", "#38a876", 1200); e.objeto(c, (c) => { e.caja(c, 110, 740, 860, 470, 30, "#1f1b3d"); for (const x of [160, 570]) e.caja(c, x, 850, 350, 310, 20, "#3a3560"); }); texto(c, 335, 800, "HIM", 72, { color: "#fff" }); texto(c, 745, 800, "YOU", 72, { color: "#fff" }); texto(c, 335, 1008, a > 0.02 ? String(n) : "-", 290, { color: "#8fe05c" }); texto(c, 745, 1008, b > 0.02 ? "0" : "-", 290 * (b > 0.02 ? b : 1), { color: "#ff5c6c" }); for (const x of [310, 780]) sombra(c, x, 1986, 160); gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 310, suelo: 1980, alto: 690, pose: a > 0.5 ? "arriba" : "quieto", cara: "normal", mira: 0.3, giro: 0.03 * w, t }); gente(c, TEO, { x: 780, suelo: 1980, alto: 700, pose: b > 0.5 ? "cabeza" : "jarras", cara: b > 0.5 ? "susto" : "listo", mira: -0.5, miraY: -0.7, giro: 0.03 * w, t }); if (a > 0.5) confeti(c, 310, 1350, t, UNA, { n: 22 });
  });
}
