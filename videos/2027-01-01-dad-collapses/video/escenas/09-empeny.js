// «Arms straight. Push hard. Push fast. Let it come back up. Again.» Iris aprieta: fuerte, rápido, y deja subir.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, FILLA, cuina, pareTerra, empeny, sombra, letrero, flecha } from "../comun.js";
const f = voz.frase(9);
export const empieza = "arms@9", RECTES = f.en("straight"), FORT = f.en("hard"), RAPID = f.en("fast"), TORNA = f.en("back"), MES = f.en("Again");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FORT, 1.05], [TORNA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > FORT - 0.15, k = n ? Math.pow(Math.abs(Math.sin((t - FORT + 0.15) * 5.6)), 1.4) : 0; cuina(c, t); sombra(c, 470, 2050, 440); const h = empeny(c, FILLA, 470, 1990, 900, t, k, { cara: n ? "enfado" : "listo", sudor: n }); pareTerra(c, 510, 2050, 0.95, t, { aprieta: k }); e.objeto(c, (c) => e.caja(c, 412, 1852 + 52 * k, 124, 66, 30, "#eeb083")); if (n) for (const q of [-1, 1]) flecha(c, 540 + q * 410, 1480 + 110 * k, 170, 1.571, "#ff3b4e", { ancho: 80 }); const i = t > TORNA - 0.5 ? 3 : t > RAPID - 0.15 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["arms STRAIGHT", "push HARD", "push FAST", "let it come UP"][i], [122, 156, 156, 116][i], { fondo: ["#fff", "#ff3b4e", "#ffd23f", "#8fe05c"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [RECTES - 0.2, FORT - 0.1, RAPID - 0.1, TORNA - 0.45][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
