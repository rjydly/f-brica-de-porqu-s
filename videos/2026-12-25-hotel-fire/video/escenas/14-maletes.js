// «Send this to the friend who packs three suitcases for two days.» Lola entra en recepción con tres maletas con cara, una encima de otra; la de arriba, un perrito.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, fondo, gente, maleta, ojos, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", TRES = f.en("three"), DOS = f.en("two");
export function pinta(c, t) {
  const w = Math.sin(t * 6), k = [0, 1, 2].map((i) => p.llega(p.rango(t, TRES - 0.5 + i * 0.2, TRES - 0.2 + i * 0.2)));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [TRES, 1], [DOS, 1.04], [f.hasta + 0.6, 1.12]])(t) }, () => {
    fondo(c, "#ffc2d6", "#ffb6ce", 1930, "#d97a9c"); e.objeto(c, (c) => { e.caja(c, 640, 1020, 420, 150, 18, "#8a4a2a"); }); c.fillStyle = "#ffe27a"; c.font = e.letra("fuerte", 92); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HOTEL", 850, 1100); sombra(c, 290, 1996, 180); gente(c, LOLA, { x: 290, suelo: 1990, alto: 900, pose: "saluda", cara: "contento", mira: 0.7, giro: 0.03 * w, t }); sombra(c, 780, 2000, 210); [["#4cc3ff", 0.95, 2000], ["#ffb52e", 0.8, 1722], ["#8fe05c", 0.65, 1488]].forEach(([col, s, y], i) => { if (k[i] > 0) maleta(c, 780 + 8 * i * Math.sin(t * 3), y - 900 * (1 - k[i]), s, t, { col, boca: i ? "o" : "mal", cejas: -0.8, mira: -0.5 }); }); if (t > DOS - 0.2) bocadillo(c, 500, 870, "just two days!", 94, p.rebota(p.rango(t, DOS - 0.2, DOS)), { ang: -0.03, lado: -1 }); void ojos;
  });
}
