// «It's a handle. With a tiny drawing. A person jumping out of a trunk.» Primer plano del tirador: el muñequito salta de un maletero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, tirador, letrero, flecha } from "../comun.js";
const f = voz.frase(8);
export const empieza = "it's@8", MANETA = f.en("handle"), DIBUIX = f.en("drawing"), SALTA = f.en("jumping");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DIBUIX, 1.08], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#12112b"; c.fillRect(-900, -900, 2900, 3800); for (const R of [760, 520]) { c.fillStyle = "rgba(157,255,106,0.08)"; p.circulo(c, 540, 1560, R * (1 + 0.03 * w)); c.fill(); } c.save(); c.translate(540, 1080); c.rotate(0.05 * Math.sin(t * 2.2)); c.translate(0, 480); tirador(c, 0, 0, 4.3, t, 1, t > DIBUIX - 0.4 ? 1 : 0); c.restore(); if (t > SALTA - 0.1) { const q = p.rango(t, SALTA - 0.1, SALTA + 0.6), k = 4 * q * (1 - q); if (q < 1) flecha(c, 640 + 60 * q, 1690 - 130 * k, 130, -0.5, "#ffd23f", { ancho: 60, k: Math.min(1, q * 6) }); } const i = t > SALTA - 0.15 ? 2 : t > DIBUIX - 0.3 ? 1 : 0; letrero(c, 540, 850, ["a HANDLE", "tiny DRAWING", "hop! OUT"][i], [156, 128, 150][i], { fondo: i === 2 ? "#ffd23f" : "#9dff6a", k: entra(t, [MANETA - 0.15, DIBUIX - 0.2, SALTA - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
