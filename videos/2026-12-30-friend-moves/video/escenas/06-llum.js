// «Step four. Carry the lamp. One lamp. Up and down, all day.» Samir sube y baja la escalera con la misma lámpara, todo el día.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, caixa, lampada, PX, PY, escala, letrero, TEO, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(6);
export const empieza = "step@6", LLUM = f.en("lamp"), UNA = f.en("One"), AMUNT = f.en("Up"), DIA = f.en("day");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    escala(c); const q = t > AMUNT - 0.2 ? (t - AMUNT + 0.2) * 0.75 : 0, tri = 1 - Math.abs(1 - (q % 2)), dir = q % 2 < 1 ? 1 : -1; const X = p.mezcla(190, 690, tri), Y = 2080 - (X + 60 - 75) / PX * PY - 6, b = 12 * Math.abs(Math.sin(t * 9)); for (const [Q, f0] of [[TEO, 0.15], [IRIS, 0.65]]) { const g = (t * 0.22 + f0) % 1, x = p.mezcla(1180, -120, g), y = 2080 - (x - 15) / PX * PY - 20; if (t > AMUNT - 0.2) { gente(c, Q, { x, suelo: y, alto: 520, pose: "quieto", cara: "dolor", sudor: true, mira: -0.8, t, manoI: [x - 50, y - 180], manoD: [x + 50, y - 180] }); caixa(c, x, y - 140, 0.8, { txt: "HEAVY" }); } } gente(c, SAMIR, { x: X, suelo: Y - (q ? b : 0), alto: 860, pose: q ? "camina" : "quieto", cara: "contento", mira: 0.6, t, manoD: [X + 245, Y - 390 - b] }); lampada(c, X + 256, Y - 320 - b, 0.8, t, { ang: 0.06 * Math.sin(t * 9) }); const n = t > DIA - 0.5; if (t < LLUM - 0.15) letrero(c, 540, 850, "STEP 4", 170, { fondo: "#ffd23f", k: entra(t, f.desde + 0.05), ang: 0.03 }); letrero(c, 540, 850, n ? "ALL day" : t > UNA - 0.1 ? "ONE lamp" : "the LAMP", n ? 170 : 156, { fondo: n ? "#8fe05c" : "#ffd23f", k: entra(t, n ? DIA - 0.35 : t > UNA - 0.1 ? UNA : LLUM - 0.15), ang: n ? 0.03 : -0.03 });
  });
}
