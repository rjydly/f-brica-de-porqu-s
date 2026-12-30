// «That's your door. One step. Diagonal. Toward the edge.» Desde arriba: un paso en diagonal, entre dos cabezas, hacia el borde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, capet, dalt, letrero, flecha } from "../comun.js";
const f = voz.frase(13);
export const empieza = "that's@13", PORTA = f.en("door"), PAS = f.en("step"), DIAG = f.en("Diagonal"), VORA = f.en("edge");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DIAG, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, PAS - 0.1, DIAG + 0.3)), X = p.mezcla(300, 480, u), Y = p.mezcla(1820, 1640, u); dalt(c, t, { d: 172, buit: 850, forat: [[300, 1820, 190], [390, 1730, 160], [480, 1640, 190]] }); c.fillStyle = "rgba(143,224,92,0.28)"; c.fillRect(940, 900, 1100, 2000); const k = p.rango(t, DIAG - 0.2, DIAG + 0.15); if (k > 0) flecha(c, 330, 1790, 760 * k, -0.785, "#8fe05c", { ancho: 60 }); capet(c, X, Y, 1.75, "#ff5c9a", "#5a3056", { monyo: 1, a: 0.7 }); capet(c, X - 105, Y + 105, 1.65, "#ffd23f", "#1f1b3d", { a: 0.7 }); c.strokeStyle = "#ffd23f"; c.lineWidth = 12; p.circulo(c, X, Y, 165 + 8 * w); c.stroke(); const i = t > VORA - 0.25 ? 3 : t > DIAG - 0.1 ? 2 : t > PAS - 0.2 ? 1 : 0; letrero(c, 540, 850, ["your DOOR", "1 step", "DIAGONAL", "to the EDGE"][i], [146, 160, 150, 132][i], { fondo: i > 1 ? "#8fe05c" : "#fff", k: entra(t, [PORTA - 0.1, PAS - 0.1, DIAG - 0.05, VORA - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
