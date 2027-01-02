// «So, which one got you? One, two, or three?» Tres fichas: nariz, calcetín y ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, cervell, nas, mitjo, ullsG, salt, fichas, rot } from "../comun.js";
const f = voz.frase(14);
export const empieza = "so@14", UN = f.en('one', 2), DOS = f.en("two"), TRES = f.en("three");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fb8ff", "#86b0f8"); cervell(c, 540, 2112 - 16 * Math.abs(Math.sin(t * 6)), p.mezcla(1.5, 0.62, p.suaviza(p.rango(t, UN - 0.3, UN))), t, { boca: "risa", miraY: -0.8, mI: [-230, -380 - 14 * Math.sin(t * 9)], mD: [230, -380 + 14 * Math.sin(t * 9)] }); fichas(c, t, [{ T: UN, dice: "1 · NOSE", color: "#ffb03c", icono: (c) => nas(c, 0, 24, 1.05) }, { T: DOS, dice: "2 · SOCKS", color: "#4cc9f0", icono: (c) => mitjo(c, -40, 110, 0.4, t, { bra: 0.6 }) }, { T: TRES, dice: "3 · EYES", color: "#ff5c8a", icono: (c) => ullsG(c, 0, 0, 0.52, salt(t, 0.5)) }], { y0: 800 });
    if (t < UN - 0.1) rot(c, t, [[f.desde - 0.1, "which one GOT you?", "#ffd23f"]], { y: 850 });
  });
}
