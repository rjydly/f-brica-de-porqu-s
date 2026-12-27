// «Then comes the helicopter. Two hundred miles an hour, and a camera that sees heat.» El helicóptero, con cara, cruza la noche a toda velocidad; luego enciende la cámara de calor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, nit, helic, texto, rayas, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "then@5", HELI = f.en("helicopter"), MILLES = f.en("miles"), CALOR = f.en("heat");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [HELI, 1.05], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t, { y: 2060 }); const n = t > f.en("and") - 0.05, u = p.llega(p.rango(t, f.desde - 0.1, HELI + 0.1)); if (!n && t > HELI) rayas(c, t, { y0: 1100, y1: 1900, dir: 1, n: 10 }); helic(c, p.mezcla(1500, 500, u) + 16 * w, 1480 + 26 * Math.sin(t * 3), n ? 1.1 : 1.05, t, { ang: n ? 0.03 * w : -0.1, mira: -0.7, miraY: n ? 0.8 : 0, llum: n ? 1 : 0, boca: n ? "o" : "risa" }); if (n) { const k = entra(t, CALOR - 0.4); c.save(); c.translate(790, 1840); c.scale(k, k); c.rotate(0.04 * w); e.objeto(c, (c) => { e.caja(c, -190, -130, 380, 260, 40, "#5a628a"); e.bola(c, -50, 0, 96, "#33324f"); }); c.fillStyle = "#ff8a1f"; p.circulo(c, -50, 0, 62); c.fill(); c.fillStyle = "#ffe04a"; p.circulo(c, -50, 0, 34 + 8 * w); c.fill(); texto(c, 112, 0, "HOT", 56, { color: "#fff" }); c.restore(); } letrero(c, 540, 850, n ? "it sees HEAT" : "200 mph!!", 136, { fondo: n ? "#ff8a1f" : "#ffd23f", k: entra(t, n ? CALOR - 0.35 : MILLES - 0.3), ang: -0.03 });
  });
}
