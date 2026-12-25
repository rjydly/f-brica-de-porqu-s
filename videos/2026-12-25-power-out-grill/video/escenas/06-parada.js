// «So you breathe, and you breathe. And the oxygen is still at the bus stop.» El oxígeno, con sombrero y maletín, ve pasar buses llenos; se le vuela el sombrero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bus, gas, letrero, ojos, oxi, sombra, texto, tira } from "../comun.js";
import { vena } from "./05-bus.js";
const f = voz.frase(6);
export const empieza = "so@6", RESPIRA = f.en("breathe", 2), OXIGENO = f.en("oxygen"), PARADA = f.en("stop");
export function pinta(c, t) {
  const w = Math.sin(t * 4), u = ((t - f.desde) * 0.62) % 1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [OXIGENO, 1], [PARADA, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    vena(c, t * 0.12); bus(c, p.mezcla(-700, 1900, u), 1680, 0.72, t, { quien: (c, i, x, y) => gas(c, x, y + 40, 0.46, t + i, { boca: "risa", mira: 0.6 }) }); e.objeto(c, (c) => { tira(c, [880, 2090, 880, 1330], 26, "#8a92ab"); e.caja(c, 740, 1180, 280, 170, 24, "#fff"); }); texto(c, 880, 1266, "BUS", 100, { color: "#e8334f" }); for (let i = 0; i < 3; i++) { const x = 190 + i * 215, y = 1850 + (i % 2) * 40; sombra(c, x, 1986, 90); e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, [x + q * 34, y + 60, x + q * 38, 1960], 22, "#3f90d0"); e.caja(c, x + q * 38 - 30, 1956, 62, 30, 12, "#2b2a45"); } if (i === 1) { e.caja(c, x + 84, y + 30, 100, 76, 12, "#a8613a"); tira(c, [x + 80, y + 20, x + 130, y + 26], 16, "#5cb8ff"); } }); oxi(c, x, y + 5 * Math.sin(t * 3 + i), 92, t, { boca: i === 1 ? "raya" : "mal", cejas: -0.6, mira: p.mezcla(-1, 1, u), sombrero: i === 1 ? 1 : 0 }); } letrero(c, 540, 870, t > PARADA - 0.2 ? "bus is full" : "inhale...", 112, { fondo: t > PARADA - 0.2 ? "#ff5c5c" : "#fff", color: t > PARADA - 0.2 ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > PARADA - 0.2 ? PARADA - 0.2 : f.desde, (t > PARADA - 0.2 ? PARADA - 0.2 : f.desde) + 0.2)) * (1 + 0.04 * w), ang: -0.03 }); void ojos; void RESPIRA;
  });
}
