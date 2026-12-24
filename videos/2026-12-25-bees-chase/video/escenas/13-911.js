// «Lots of stings, or trouble breathing? Call nine one one.» Bruno, hinchado y con las manos al cuello; el teléfono, serio, marca 9-1-1; llega la ambulancia.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, estallido, gente, ojos, polvo, sombra, texto, fondo } from "../comun.js";
const f = voz.frase(13);
export const empieza = "lots@13", RESPIRA = f.en("breathing"), LLAMA = f.en("call"), NUEVE = f.en("nine");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, NUEVE, f.hasta + 0.1)), w = Math.sin(t * 5), v = p.suaviza(p.rango(t, LLAMA - 0.25, LLAMA)), uno = [NUEVE, p.mezcla(NUEVE, f.hasta, 0.42), p.mezcla(NUEVE, f.hasta, 0.72)];
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.04], [RESPIRA, 1.16], [LLAMA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#bfe9ff", "#b2e2fa", 1780, "#7a86a8"); const x = p.mezcla(540, 240, v); sombra(c, x, 1906, 170); gente(c, BRUNO, { x, suelo: 1900, alto: 900 * (1 + 0.012 * Math.sin(t * 9)), pose: v > 0.5 ? "quieto" : "cuello", cara: v > 0.5 ? "preocupado" : "ahogo", mira: v > 0.5 ? 1 : 0, giro: 0.05 * w, t, tinte: ["#ff5c6c", 0.3 + 0.12 * w] }); if (v > 0) { const X = p.mezcla(1300, 760, v), k = Math.max(...uno.map((T) => p.latido(t, T + 0.03, 0.18))); e.objeto(c, (c) => { c.save(); c.translate(X, 1130); c.rotate(0.03 * Math.sin(t * 30) * k); e.caja(c, -210, -380, 420, 740, 60, "#2b2a45"); c.fillStyle = "#eaf6ff"; c.beginPath(); c.roundRect(-176, -340, 352, 660, 36); c.fill(); ojos(c, 0, -210, 1.25, t, { boca: "raya", cejas: 0.6 }); e.bola(c, 0, 230, 62, "#3fcf6f"); c.restore(); }); uno.forEach((T, i) => { if (t > T - 0.05) texto(c, X - 105 + i * 105, 1130, i ? "1" : "9", 190, { color: "#ff3b4e", k: p.rebota(p.rango(t, T - 0.05, T + 0.1)) }); }); } if (u > 0) { const X = p.mezcla(1700, 700, u); if (u < 0.98) polvo(c, X + 330, 1950, 220, (t * 2.6) % 1); e.objeto(c, (c) => { c.save(); c.translate(X, 1970 + 4 * Math.sin(t * 26)); e.caja(c, -120, -330, 460, 290, 26, "#fff"); e.caja(c, -330, -240, 230, 200, 40, "#fff"); e.caja(c, -300, -216, 130, 90, 18, "#cfeeff"); c.fillStyle = "#ff3b4e"; c.fillRect(86, -270, 44, 150); c.fillRect(33, -217, 150, 44); e.caja(c, 60, -376, 100, 46, 16, Math.sin(t * 22) > 0 ? "#4cc9f0" : "#ff5c6c"); for (const q of [-210, 210]) { e.bola(c, q, -30, 66, "#2b2a45"); e.bola(c, q, -30, 27, "#c5cbdd"); } c.restore(); }); }
  });
}
