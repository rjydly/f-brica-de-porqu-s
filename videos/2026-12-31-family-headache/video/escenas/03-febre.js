// «But nobody has a fever. And almost everyone forgets to ask one thing.» El termómetro marca normal; aparece el interrogante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, salo, gas, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", FEBRE = f.en("fever"), OBLIDA = f.en("forgets"), UNA = f.en("one");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { fondo(c, "#8fd6c4", "#86cdbb"); c.save(); c.translate(540, 1560); c.rotate(0.5 + 0.05 * Math.sin(t * 2)); e.objeto(c, (c) => { e.caja(c, -480, -90, 960, 180, 90, "#fff"); e.caja(c, -120, -56, 380, 112, 20, "#d9f0d0"); e.caja(c, 440, -36, 130, 72, 30, "#c9cfe0"); }); texto(c, 70, 6, "98.6°", 100); c.restore(); letrero(c, 540, 850, "NO fever", 156, { fondo: "#8fe05c", k: entra(t, FEBRE - 0.2), ang: -0.03 }); return; } salo(c, t, { fosc: 0.35 }); for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.strokeStyle = "rgba(255,210,63," + 0.7 * (1 - q) + ")"; c.lineWidth = 14; p.circulo(c, 540, 1540, 170 + 380 * q); c.stroke(); } texto(c, 540, 1550, "?", 460 + 20 * Math.sin(t * 3), { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.08 * Math.sin(t * 2) }); gas(c, t, 0.12); letrero(c, 540, 850, "ONE question", 126, { fondo: "#ffd23f", k: entra(t, UNA - 0.15), ang: 0.03 });
  });
}
