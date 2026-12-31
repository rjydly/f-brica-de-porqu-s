// «And from the back, somebody yells. Wait. I wasn't ready.» Desde el fondo, el abuelo levanta la mano: no estaba listo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, letrero, NORA, BRUNO, LOLA, ABUELO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", CRIDA = f.en("yells"), ESPERA = f.en("Wait"), LLEST = f.en("ready");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ESPERA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > ESPERA - 0.1; if (!n) { camp(c, t); gentada(c, t, { y1: 1900 }); const k = entra(t, CRIDA - 0.2); for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; c.strokeStyle = "rgba(255,59,78," + (1 - q) * k + ")"; c.lineWidth = 12; p.circulo(c, 800, 1225, 40 + 150 * q); c.stroke(); } sombra(c, 330, 2136, 160); gente(c, NORA, { x: 330, suelo: 2130, alto: 860, pose: "quieto", cara: "duda", mira: 0.8, miraY: -0.3, t }); letrero(c, 540, 850, "from the BACK...", 108, { fondo: "#fff", k: entra(t, CRIDA - 0.2), ang: -0.03 }); return; } camp(c, t); gentada(c, t, { y0: 1230, y1: 1500 }); sombra(c, 540, 2136, 190); const b = 24 * Math.abs(Math.sin(t * 6)); gente(c, ABUELO, { x: 540, suelo: 2130 - b, alto: 980, pose: "saluda", cara: "grito", habla: true, sudor: true, t }); [[BRUNO, 60, 0.8], [LOLA, 1020, -0.8]].forEach(([Q, x, m], i) => gente(c, Q, { x, suelo: 2360, alto: 780, pose: "quieto", cara: "enfado", mira: m, t: t + i })); letrero(c, 540, 850, t > LLEST - 0.5 ? "I wasn't READY!" : "WAIT!", t > LLEST - 0.5 ? 114 : 220, { fondo: "#ffd23f", k: entra(t, t > LLEST - 0.5 ? LLEST - 0.45 : ESPERA - 0.05), ang: 0.03 });
  });
}
