// «Step two. Look at your screen, and sigh. Like it owes you money.» Paso 2: Teo suspira delante de la pantalla; la pantalla, culpable, se da la vuelta a los bolsillos vacíos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, tira, entra, oficina, TEU, monitor, mesa, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "step@5", SOSPIR = f.en("sigh"), DEU = f.en("owes");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SOSPIR, 1.06], [DEU, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    oficina(c, t); const s = p.suaviza(p.rango(t, SOSPIR - 0.3, SOSPIR + 0.1)) * (1 - p.rango(t, SOSPIR + 0.9, SOSPIR + 1.4)), n = t > DEU - 0.15; gente(c, TEU, { x: 250, suelo: 2300, alto: 1000, pose: "jarras", cara: n ? "enfado" : s > 0.2 ? "triste" : "duda", mira: 0.8, miraY: 0.1, giro: 0.05 * s + 0.02 * w, t }); mesa(c, 1950); c.save(); c.translate(720, 1600 + (n ? 6 * Math.sin(t * 20) : 0)); monitor(c, 0, 0, 0.94, (c) => { c.fillStyle = n ? "#ffd6e0" : "#d6ecff"; c.fillRect(-300, -200, 600, 400); ojos(c, 0, -30, 2, t, { boca: n ? "mal" : "raya", cejas: n ? -0.9 : 0, mira: -0.8, miraY: n ? 0.3 : 0 }); }); if (n) { const k = p.rebota(p.rango(t, DEU - 0.1, DEU + 0.2)); for (const q of [-1, 1]) { e.objeto(c, (c) => { c.save(); c.translate(q * 256, 60); c.scale(k, k); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-34, -40); g.lineTo(34, -40); g.quadraticCurveTo(64, 60 + 8 * w, 0, 100); g.quadraticCurveTo(-64, 60 - 8 * w, -34, -40); g.closePath(); }, "#fff"); c.restore(); tira(c, [q * 246, -40, q * 306, 0, q * 266, 50], 34, "#2b2a45"); }); } } c.restore(); if (s > 0) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; c.fillStyle = "rgba(255,255,255," + 0.85 * (1 - q) * s + ")"; p.nube(c, 430 + 200 * q, 1560 + 40 * Math.sin(q * 5 + i), 120 + 120 * q, 80 + 80 * q); c.fill(); } letrero(c, 540, 850, n ? "it owes you money" : "2. sigh", n ? 104 : 136, { fondo: n ? "#fff" : "#8fdcff", k: entra(t, n ? DEU - 0.15 : f.desde + 0.1), ang: -0.03 });
  });
}
