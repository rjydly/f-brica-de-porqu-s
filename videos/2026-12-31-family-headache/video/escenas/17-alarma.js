// «And tomorrow, you buy the alarm. Four beeps, and a pause. That one means, get out.» La alarma en la pared: cuatro pitidos y una pausa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, salo, alarma, sombra, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "and@17", ALARMA = f.en("alarm"), QUATRE = f.en("Four"), PAUSA = f.en("pause"), FORA = f.en("out");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [QUATRE, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    salo(c, t); const q = t > QUATRE - 0.05 ? (t - QUATRE + 0.05) : -1, on = q >= 0 && q < 0.92 && (q % 0.23) < 0.15 ? 1 : 0, n = t > FORA - 0.3; const k = entra(t, f.desde + 0.05); alarma(c, 540, 1330, 1.5 * k * (1 + 0.04 * on), t, on || (n && Math.sin(t * 9) > 0 ? 1 : 0)); const m = q >= 0 ? Math.min(4, Math.floor(q / 0.23) + 1) : 0; if (q >= 0) for (let i = 0; i < 4; i++) { c.fillStyle = i < m ? "#ff3b4e" : "rgba(255,255,255,0.4)"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; p.circulo(c, 300 + i * 160, 1660, 50 * (i < m ? 1 : 0.8)); c.fill(); c.stroke(); } sombra(c, 540, 2196, 150); gente(c, JO, { x: 540, suelo: 2570, alto: 800, pose: n ? "arriba" : "quieto", cara: n ? "grito" : t < QUATRE ? "contento" : "listo", miraY: -0.9, t }); const i = n ? 3 : t > PAUSA - 0.2 ? 2 : t > QUATRE - 0.1 ? 1 : 0; letrero(c, 540, 850, ["buy THIS", "4 BEEPS", "...pause...", "= GET OUT"][i], [150, 160, 130, 146][i], { fondo: ["#fff", "#ff3b4e", "#fff", "#8fe05c"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [ALARMA - 0.2, QUATRE - 0.08, PAUSA - 0.1, FORA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
