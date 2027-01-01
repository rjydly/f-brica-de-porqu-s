// «Five hours. Ropes. One by one. And ski patrol got every single one of them down.» El contador baja de 174 a cero; la gente baja por las cuerdas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, serra, cabina, letrero, NORA, TEO, IRIS, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(16);
export const empieza = "five@16", CINC = f.en("Five"), UNXUN = f.en("One"), TOTS = f.en("every"), ABAIX = f.en('down');
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 2, y: 2000, pins: 0 }); c.fillStyle = "rgba(255,150,110," + 0.35 * p.rango(t, f.desde, FIN) + ")"; c.fillRect(-900, -900, 2900, 3900); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.beginPath(); c.moveTo(-100, 1020); c.lineTo(1180, 1020); c.stroke(); for (let i = 0; i < 3; i++) { const X = 190 + i * 350; cabina(c, X, 1020, 0.72, t + i, { gent: t < TOTS, col: ["#e8303e", "#4c8dff", "#ffb52e"][i] }); c.strokeStyle = "#ffb52e"; c.lineWidth = 10; c.beginPath(); c.moveTo(X + 60, 1290); c.lineTo(X + 60, 1990); c.stroke(); const Q = [[NORA, LOLA], [TEO, SAMIR], [IRIS, ABUELO]][i], v = 2 + (t - f.desde) * 0.55 + i * 0.33; gente(c, { ...Q[Math.floor(v) % 2], gorro: "lana", colorGorro: ["#ffd23f", "#8fe05c", "#ff9ec2"][i] }, { x: X + 60, suelo: 1560 + 440 * (v % 1), alto: 330, pose: "quieto", cara: "feliz", t: t + i, manoI: [X + 46, 1395 + 440 * (v % 1)], manoD: [X + 74, 1395 + 440 * (v % 1)] }); } for (let i = 0; i < 6; i++) { const T = UNXUN + i * 0.2; if (t > T) gente(c, [NORA, LOLA, TEO, SAMIR, IRIS, ABUELO][i], { x: 90 + i * 180, suelo: 2140 - 24 * Math.abs(Math.sin(t * 6 + i)), alto: 300 * p.rebota(p.rango(t, T, T + 0.25)) + 1, pose: t > TOTS ? "arriba" : "saluda", cara: "feliz", t: t + i }); } const u = p.rango(t, CINC, ABAIX - 0.1), n = Math.round(174 * (1 - u)); letrero(c, 540, 850, t > ABAIX - 0.1 ? "ALL SAFE" : String(n) + " left", t > ABAIX - 0.1 ? 176 : 170, { fondo: t > ABAIX - 0.1 ? "#8fe05c" : "#ffd23f", k: entra(t, t > ABAIX - 0.1 ? ABAIX - 0.1 : f.desde + 0.02), ang: -0.03 });
  });
}
