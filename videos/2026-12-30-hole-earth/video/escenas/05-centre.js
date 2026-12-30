// «Minute nineteen. The center of the Earth. You're going eighteen thousand miles an hour.» Corte de la Tierra: la bolita pasa por el centro como una bala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, espai, tall, minut, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "minute@5", DINOU = f.en("nineteen"), CENTRE = f.en("center"), DIVUIT = f.en("eighteen"), MILLES = f.en("miles");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CENTRE, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    espai(c, t); const u = p.rango(t, f.desde, CENTRE), z = t > CENTRE ? 0.02 * Math.sin(t * 30) : 0; tall(c, 540, 1560, 450, t, p.mezcla(-0.75, 0, u * u) + z, { cua: 20 + 44 * u }); if (t > CENTRE) for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; c.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; c.lineWidth = 12; p.circulo(c, 540, 1560, 60 + 240 * q); c.stroke(); } minut(c, 205, 1190, 19, t, entra(t, DINOU - 0.2)); const n = t > DIVUIT - 0.2; letrero(c, 540, 850, n ? "18,000 mph" : "the CENTER", 146, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? DIVUIT - 0.1 : CENTRE - 0.15), ang: n ? 0.03 : -0.03 });
  });
}
