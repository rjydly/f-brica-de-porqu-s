// «Yours is twelve minutes old. And it smells like fries.» Un rastro de patatas fritas lleva hasta tu puerta; el sabueso se relame.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, nit, gos, patata, sombra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "yours@4", DOTZE = f.en("twelve"), OLOR = f.en("smells"), FREGIDES = f.en("fries");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DOTZE, 1.05], [OLOR - 0.05, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t, { y: 1780 }); const n = t > f.en("and") - 0.05, X = p.mezcla(-120, n ? 560 : 360, p.suaviza(p.rango(t, f.desde - 0.3, FIN + 0.2))); e.objeto(c, (c) => { e.caja(c, 780, 1200, 420, 740, 10, "#ff9c5a"); e.caja(c, 850, 1440, 220, 500, 10, "#ff5c5c"); e.bola(c, 890, 1700, 18, "#ffd23f"); e.pieza(c, (g) => p.poligonoRedondo(g, [[720, 1220], [1000, 1010], [1280, 1220]], 12), "#7a3f6a"); }); for (let i = 0; i < 9; i++) { const x = 60 + i * 95; if (x > X + 200) patata(c, x, 2020 + 24 * Math.sin(i * 2), i * 1.3 + 0.1 * w); } sombra(c, X, 2056, 240); gos(c, X, 2050, 0.95, t, { corre: 1, bajo: n ? 0.7 : 0.4, abre: n ? 0.35 : 0, boca: null }); if (n) { const k = entra(t, FREGIDES - 0.15); c.save(); c.translate(300, 1270); c.scale(k, k); c.rotate(0.05 * w); e.objeto(c, (c) => { for (let i = 0; i < 7; i++) { c.save(); c.translate(-90 + i * 30, -60); c.rotate(-0.24 + i * 0.08); e.caja(c, -15, -130 - (i % 3) * 24, 30, 190, 8, "#ffd23f"); c.restore(); } e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, -60], [130, -60], [100, 170], [-100, 170]], 14), "#ff3b4e"); }); ojos(c, 0, 40, 0.9, t, { boca: "risa" }); c.restore(); } letrero(c, 540, 850, n ? "sniff... FRIES" : "12 MINUTES old", 116, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? OLOR - 0.1 : DOTZE - 0.1), ang: 0.03 });
  });
}
