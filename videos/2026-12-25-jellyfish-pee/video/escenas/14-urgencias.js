// «Trouble breathing? Chest pain? Forget all this. Get emergency help.» Iris con las manos al cuello; el teléfono, serio, pasa por delante de todo; llega la ambulancia.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, ojos, playa, polvo, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "trouble@14", PECHO = f.en("chest"), OLVIDA = f.en("forget"), AYUDA = f.en("emergency");
export function pinta(c, t) {
  const w = Math.sin(t * 5), v = p.suaviza(p.rango(t, OLVIDA - 0.25, OLVIDA)), u = p.llega(p.rango(t, AYUDA - 0.1, f.hasta + 0.1));
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.06], [PECHO, 1.16], [OLVIDA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    playa(c, t); const x = p.mezcla(540, 260, v); sombra(c, x, 1906, 180); gente(c, IRIS, { x, suelo: 1900, alto: 920, pose: v > 0.5 ? "quieto" : "cuello", cara: v > 0.5 ? "preocupado" : "ahogo", mira: v > 0.5 ? 1 : 0, giro: 0.05 * w, t, tinte: ["#ff5c6c", 0.24 + 0.1 * w] }); if (v > 0) { const X = p.mezcla(1350, 780, v); e.objeto(c, (c) => { c.save(); c.translate(X, 1130); c.rotate(0.05 * Math.sin(t * 28)); e.caja(c, -200, -370, 400, 720, 60, "#2b2a45"); c.fillStyle = "#ffe9e9"; c.beginPath(); c.roundRect(-168, -332, 336, 644, 36); c.fill(); ojos(c, 0, -180, 1.25, t, { boca: "raya", cejas: 0.6 }); c.fillStyle = "#ff3b4e"; c.fillRect(-32, 10, 64, 190); c.fillRect(-95, 73, 190, 64); c.restore(); }); } if (u > 0) { const X = p.mezcla(1750, 720, u); if (u < 0.98) polvo(c, X + 330, 1990, 220, (t * 2.6) % 1, { color: "#f2cb82" }); e.objeto(c, (c) => { c.save(); c.translate(X, 2010 + 4 * Math.sin(t * 26)); e.caja(c, -120, -330, 460, 290, 26, "#fff"); e.caja(c, -330, -240, 230, 200, 40, "#fff"); e.caja(c, -300, -216, 130, 90, 18, "#cfeeff"); c.fillStyle = "#ff3b4e"; c.fillRect(86, -270, 44, 150); c.fillRect(33, -217, 150, 44); e.caja(c, 60, -376, 100, 46, 16, Math.sin(t * 22) > 0 ? "#4cc9f0" : "#ff5c6c"); for (const q of [-210, 210]) { e.bola(c, q, -30, 66, "#2b2a45"); e.bola(c, q, -30, 27, "#c5cbdd"); } c.restore(); }); }
  });
}
