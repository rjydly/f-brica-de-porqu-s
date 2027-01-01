// «That's why you did it at the airport. Have a good flight. You too.» El mostrador del aeropuerto: ella no va a ninguna parte.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, sombra, letrero, TEO, IRIS } from "../comun.js";
const f = voz.frase(5);
export const empieza = "that's@5", AERO = f.en("airport"), VOL = f.en("flight"), TU = f.en('you', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#bfe0f5"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "#8fc4e8"; c.fillRect(-900, 1180, 2900, 520); for (let i = -1; i < 4; i++) { c.fillStyle = "#fff"; c.fillRect(i * 360 - 60, 1160, 26, 560); } const ax = ((t * 190) % 1700) - 300; c.save(); c.translate(ax, 1330 - 0.1 * ax); c.rotate(-0.1); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-170, -10], [-220, -100], [-170, -100], [-110, -16]], 8), "#4c8dff"); e.caja(c, -180, -34, 350, 68, 34, "#fff"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-10, 10], [-90, 100], [-40, 100], [70, 10]], 8), "#4c8dff"); }); c.restore(); c.fillStyle = "#8d95b3"; c.fillRect(-900, 1700, 2900, 1500); const n = t > TU - 0.1; gente(c, { ...IRIS, ropa: "#2f4fa8", franja: "#ffd23f" }, { x: 750, suelo: 2110, alto: 900, pose: "quieto", cara: n ? "duda" : "feliz", habla: !n, mira: -0.6, t }); e.objeto(c, (c) => { e.caja(c, 500, 1830, 700, 600, 24, "#2f4fa8"); e.caja(c, 480, 1800, 740, 60, 20, "#fff"); }); sombra(c, 260, 2150, 170); gente(c, TEO, { x: 260, suelo: 2144, alto: 940, pose: n ? "cabeza" : "saluda", cara: n ? "susto" : "feliz", mira: 0.6, tinte: ["#ff4a4a", n ? 0.5 * p.rango(t, TU + 0.2, TU + 0.6) : 0], t }); e.objeto(c, (c) => { e.caja(c, 388, 1960, 150, 200, 22, "#ff8f3f"); e.caja(c, 436, 1890, 54, 80, 14, "#5a5f7a"); }); letrero(c, 540, 850, n ? "YOU TOO!" : t > VOL - 0.4 ? "good FLIGHT!" : "the AIRPORT", n ? 180 : 136, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? TU - 0.05 : t > VOL - 0.4 ? VOL - 0.35 : AERO - 0.2), ang: 0.03 });
  });
}
