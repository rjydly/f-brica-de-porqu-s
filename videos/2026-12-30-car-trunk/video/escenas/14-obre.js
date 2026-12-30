// «Pop. Light. Air. A very confused neighbor.» La tapa se abre; entra la luz; el vecino mira con la bolsa de la compra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, garatge, cul, sombra, estallido, letrero, TEO, ABUELO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "pop@14", LLUM = f.en("Light"), AIRE = f.en("Air"), VEI = f.en("neighbor");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [LLUM, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    garatge(c, t); const k = p.llega(p.rango(t, f.desde - 0.1, f.desde + 0.25)); const v = t > f.en("a") - 0.1; const X = p.mezcla(540, 380, p.suaviza(p.rango(t, f.en("a") - 0.2, f.en("a") + 0.3))); for (let i = 0; i < 9; i++) { c.save(); c.translate(X, 1500); c.rotate(i * 0.7 + t * 0.2); c.fillStyle = "rgba(255,255,255," + 0.35 * k + ")"; p.poligono(c, [[-30, 0], [30, 0], [150, -1200], [-150, -1200]]); c.fill(); c.restore(); } sombra(c, X, 2070, 420); cul(c, X, 2060, 1.08, { tapa: 1, dins: (c) => gente(c, TEO, { x: 0, suelo: p.mezcla(160, -110, k), alto: 640, pose: "arriba", cara: v ? "ahogo" : "contento", mira: v ? 0.9 : 0, t }) }); estallido(c, X, 1300, 420, p.rango(t, f.desde, f.desde + 0.5)); if (v) { const u = p.llega(p.rango(t, f.en("a") - 0.1, VEI)); sombra(c, 1250 - 350 * u, 2096, 150); gente(c, ABUELO, { x: 1250 - 350 * u, suelo: 2090, alto: 860, pose: u < 1 ? "camina" : "quieto", cara: "susto", mira: -0.9, t, manoI: [1140 - 350 * u, 1800] }); c.save(); c.translate(1130 - 350 * u, 1890); c.rotate(0.04 * w); e.objeto(c, (c) => { e.caja(c, 30, -200, 30, 130, 8, "#d98a3a"); e.bola(c, -30, -90, 44, "#8fe05c"); e.caja(c, -80, -90, 160, 200, 12, "#c98a5a"); }); c.restore(); } const i = t > VEI - 0.4 ? 3 : t > AIRE - 0.05 ? 2 : t > LLUM - 0.05 ? 1 : 0; letrero(c, 540, 850, ["POP!", "LIGHT", "AIR", "uh... hello?"][i], [200, 170, 180, 126][i], { fondo: ["#ffd23f", "#fff", "#8fc3ff", "#fff"][i], k: entra(t, [f.desde - 0.05, LLUM, AIRE, VEI - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
