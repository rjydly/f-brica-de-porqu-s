// «Now count. One. Two. Three. And the dog.» Teo cuenta: uno, dos, tres... y el perro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, gos, neu, carrer, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "now@12", COMPTA = f.en("count"), UN = f.en("One"), DOS = f.en("Two"), TRES = f.en("Three"), GOS = f.en("dog");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { porta: 0 }); const L = [[JO, 190, 900, UN], [PETIT, 460, 640, DOS], [PARE, 740, 920, TRES]]; L.forEach(([Q, x, H, T], i) => { const on = t > T - 0.1, q = p.latido(t, T, 0.3); sombra(c, x, 2110, 140); gente(c, Q, { x, suelo: 2104 - 40 * q, alto: H, pose: on ? "quieto" : "tiembla", cara: on ? "contento" : "preocupado", t: t + i }); const k = entra(t, T - 0.1); if (k > 0) { const Y = 2104 - H - 70; e.objeto(c, (c) => e.bola(c, x, Y, 62 * k, "#8fe05c")); texto(c, x, Y + 4, String(i + 1), 84 * k); } }); const T = GOS - 0.1; gos(c, 910, 2150 - 70 * p.latido(t, GOS, 0.3), 0.55, t, { mira: -1 }); const k = entra(t, T); if (k > 0) { e.objeto(c, (c) => e.bola(c, 910, 1750, 62 * k, "#ffd23f")); texto(c, 910, 1754, "+1", 74 * k); } neu(c, t); letrero(c, 540, 850, t > T ? "and the DOG" : "now COUNT", 140, { fondo: t > T ? "#ffd23f" : "#8fe05c", k: entra(t, t > T ? T : COMPTA - 0.15), ang: -0.03 });
  });
}
