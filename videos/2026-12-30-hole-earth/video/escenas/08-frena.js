// «Then you start to slow down. Because now the Earth is pulling you back.» Bruno sube cada vez más despacio; una mano enorme, la Tierra, tira de él hacia abajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, tunel, letrero, flecha } from "../comun.js";
const f = voz.frase(8);
export const empieza = "then@8", FRENA = f.en("slow"), TIRA = f.en("pulling");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, FIN), v = 2600 * (u - u * u * 0.46) * (FIN - f.desde) * 0.6; tunel(c, t, -v); const n = t > TIRA - 0.5; const s = n ? 14 * Math.sin(t * 18) : 0; const cl = { x: 540 + s * 0.4, suelo: 1960 - 60 * u + s * 0.4, alto: 820, pose: "arriba", cara: n ? "dolor" : "listo", miraY: -0.7, t }; bru(c, cl); if (n) { const k = p.llega(p.rango(t, TIRA - 0.5, TIRA)); for (const q of [-1, 1]) flecha(c, 540 + q * 270, 1500 + 60 * ((t * 1.4) % 1), 220 * k, 1.571, "#ff3b4e", { ancho: 70 }); } else for (const q of [-1, 1]) flecha(c, 540 + q * 270, 1700 - 90 * ((t * 1.6) % 1), 200 - 90 * u, -1.571, "#8fe05c", { ancho: 60 }); letrero(c, 540, 850, n ? "Earth: COME BACK" : "slowing down", n ? 100 : 128, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? TIRA - 0.35 : FRENA - 0.15), ang: -0.03 });
  });
}
