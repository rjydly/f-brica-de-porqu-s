// «You can't talk? In many places, you can text nine one one.» La pantalla del móvil: el mensaje al 911 se escribe solo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, movil, habitacio, texto, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", PARLAR = f.en("talk"), LLOCS = f.en("places"), TEXT = f.en("text");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TEXT, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, { x: 60 }); const s = "Someone broke in. 24 Oak St.", k = Math.floor(p.rango(t, f.en("in") - 0.1, FIN) * s.length); movil(c, 540, 1490 + 8 * w, 1.95, t, { ang: 0.02 * w, dentro: (c) => { c.fillStyle = "#eef2ff"; c.fillRect(-140, -250, 280, 500); c.fillStyle = "#2f6fd0"; c.fillRect(-140, -250, 280, 82); texto(c, 0, -208, "To: 911", 44, { color: "#fff" }); e.caja(c, -112, -130, 224, 170, 26, "#7dd3a0", { grosor: 5 }); const L = [s.slice(0, 13), s.slice(13, 18), s.slice(18)]; let m = k; L.forEach((l, i) => { texto(c, -92, -96 + i * 50, l.slice(0, Math.max(0, m)).trim(), 29, { alinea: "left" }); m -= l.length; }); for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(47,111,208," + (0.4 + 0.4 * Math.sin(t * 7 - i)) + ")"; p.circulo(c, -30 + i * 30, 110, 9); c.fill(); } } }); letrero(c, 540, 850, t > f.en("in") - 0.05 ? "TEXT 911" : "can't talk?", 134, { fondo: t > f.en("in") - 0.05 ? "#8fe05c" : "#fff", k: entra(t, t > f.en("in") - 0.05 ? f.en("in") : PARLAR - 0.15), ang: -0.03 });
  });
}
