// «If you pull, the pole doesn’t lose anything. You do.» Tira y afloja: la farola, tan tranquila, tomando un café; al otro lado, la lengua, aterrada, se estira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { calle, farola, lenguaP, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "if@5", TIRAS = f.en("pull"), NADA = f.en("anything"), TU = f.en("you", 2);
export function pinta(c, t) {
  const g = t > TU - 0.12, w = Math.sin(t * 9), u = 30 * Math.sin(t * 7);
  p.pantalla(c, { x: g ? p.mezcla(540, 420, p.rango(t, TU - 0.12, TU + 0.1)) : 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NADA, 1], [TU - 0.12, 1.02], [TU + 0.1, 1.16], [f.hasta + 0.4, 1.22]])(t) }, () => {
    calle(c, t); sombra(c, 820, 2004, 150); farola(c, 820, 2000, 1.1, t, { boca: "feliz", cierra: g ? 0 : Math.sin(t * 3) > 0 ? 1 : 0, mira: -0.4 }); e.objeto(c, (c) => { tira(c, [350 + u, 1700, 560, 1690 + 6 * w, 750, 1680], 26, "#c98a4c"); e.caja(c, 730, 1640, 180, 60, 16, "#c98a4c"); tira(c, [880, 1560, 980, 1540, 985, 1480], 28, "#7a88b0"); e.caja(c, 940, 1400, 96, 90, 16, "#fff"); }); c.strokeStyle = "#fff"; c.lineWidth = 9; c.lineCap = "round"; for (const q of [968, 1006]) { c.beginPath(); c.moveTo(q, 1380); c.quadraticCurveTo(q + 14 * Math.sin(t * 4), 1350, q, 1320); c.stroke(); } sombra(c, 270, 2004, 190); lenguaP(c, 270 + u * 0.7, 2000, 1.2, t, { boca: "o", cejas: -0.9, mira: g ? 0 : 0.8, ang: -0.12 + 0.03 * w, brazos: [[150, -230], [130, -270]] }); if (t > NADA - 0.4) letrero(c, g ? 420 : 540, g ? 880 : 870, g ? "you do!" : "pole: fine", g ? 118 : 122, { fondo: g ? "#ff5c5c" : "#8fe05c", color: g ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, g ? TU - 0.1 : NADA - 0.4, (g ? TU - 0.1 : NADA - 0.4) + 0.2)), ang: -0.03 }); void TIRAS;
  });
}
