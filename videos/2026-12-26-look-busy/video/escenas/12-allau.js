// «More work.» Teo abre el regalo: una avalancha de papeles lo tapa hasta los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, oficina, az, TEU, papel, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "more@12", FEINA = f.en("work");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [FEINA, 1.12], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, FEINA + 0.35); oficina(c, t, { a: "#ffcf9f", b: "#ffc48c", s: "#c96a50" }); gente(c, TEU, { x: 540, suelo: 2080, alto: 1080, pose: "arriba", cara: "grito", mira: 0, miraY: -0.5, t }); for (let i = 0; i < 46; i++) { const T = f.desde + az(i) * 0.6, q = p.rango(t, T, T + 0.45), x = 40 + ((i * 197) % 1000), Y = p.mezcla(700, 2150 - Math.floor(i / 6) * 74, q * q); if (q > 0) papel(c, x + 20 * Math.sin(t * 5 + i) * (1 - q), Y, 0.95, (az(i + 7) - 0.5) * 1.4 + (1 - q) * t * 4, t); } letrero(c, 540, 850, "MORE WORK", 146, { fondo: "#ff4f5c", color: "#fff", k: entra(t, f.desde + 0.05) * (1 + 0.04 * Math.sin(t * 30) * u), ang: -0.03 });
  });
}
