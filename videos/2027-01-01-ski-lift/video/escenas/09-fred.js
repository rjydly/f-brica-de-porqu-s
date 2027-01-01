// «But not today. So now, the real problem is the cold.» Hoy no: el termómetro baja y el aliento se hace blanco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cable, cadira, germans, baf, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "but@9", AVUI = f.en("today"), FRED = f.en("cold");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("so") - 0.05, u = p.rango(t, f.desde, FRED); serra(c, t, { h: 0, y: 2010 }); c.fillStyle = "rgba(60,80,190," + (0.15 + 0.35 * u) + ")"; c.fillRect(-900, -900, 2900, 3900); cable(c, 400, 1030); cadira(c, 400, 1030, 0.9, t, {}, (c) => germans(c, t, { junts: 0.3, g: { cara: n ? "dolor" : "preocupado", pose: n ? "tiembla" : "quieto", tinte: ["#8fb8ff", 0.35 * u] }, k: { cara: n ? "dolor" : "triste", pose: n ? "tiembla" : "quieto", tinte: ["#8fb8ff", 0.35 * u] } })); baf(c, 360, 1290, t); baf(c, 600, 1420, t + 0.5); c.save(); c.translate(920, 1260); e.objeto(c, (c) => { e.caja(c, -52, 0, 104, 560, 52, "#fff"); e.bola(c, 0, 590, 92, n ? "#4c8dff" : "#ff5c5c"); }); c.fillStyle = n ? "#4c8dff" : "#ff5c5c"; c.fillRect(-20, p.mezcla(90, 450, u), 40, 600 - p.mezcla(90, 450, u)); c.strokeStyle = "#1f1b3d"; c.lineWidth = 7; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(24, 80 + i * 70); c.lineTo(50, 80 + i * 70); c.stroke(); } c.restore(); neu(c, t, 34); letrero(c, 540, 850, n ? "the COLD" : "NOT today", n ? 184 : 166, { fondo: n ? "#8fd0ff" : "#fff", k: entra(t, n ? FRED - 0.25 : AVUI - 0.2), ang: 0.03 });
  });
}
