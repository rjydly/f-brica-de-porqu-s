// «Before takeoff. Eleven rows to the front. Four to the back.» Antes de despegar: el esquema del avión, 11 filas adelante, 4 atrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, exit, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(9);
export const empieza = "before@9", ABANS = f.en("takeoff"), ONZE = f.en("Eleven"), QUATRE = f.en("Four");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd0f0", "#86c8ea", 2080, "#6fb4da"); c.save(); c.translate(540, 1530); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, 640); g.lineTo(-190, -300); g.quadraticCurveTo(-180, -540, 0, -580); g.quadraticCurveTo(180, -540, 190, -300); g.lineTo(190, 640); g.closePath(); }, "#fff")); const m = t > QUATRE - 0.1, o = t > ONZE - 0.1, a = p.rango(t, ONZE - 0.1, ONZE + 0.8) * 11, b = p.rango(t, QUATRE - 0.1, QUATRE + 0.45) * 4; for (let i = 0; i < 16; i++) { const jo = i === 11, on = i < 11 ? i >= 11 - a : i - 11 <= b; for (const X of [-150, -96, 42, 96]) { c.fillStyle = "#1f1b3d"; c.beginPath(); c.roundRect(X - 1, -391 + i * 60, 50, 48, 12); c.fill(); c.fillStyle = jo && X === 42 ? "#ff7a3d" : on && !jo ? (i < 11 ? "#ffd23f" : "#8fe05c") : "#a9bfe8"; c.beginPath(); c.roundRect(X + 4, -386 + i * 60, 40, 38, 9); c.fill(); } } c.restore(); exit(c, 540, 1070, 0.62); exit(c, 540, 2088, 0.62); e.objeto(c, (c) => e.bola(c, 860, 1820, 116, "#ffe0b8")); c.save(); p.circulo(c, 860, 1820, 106); c.clip(); gente(c, JO, { x: 860, suelo: 2170, alto: 480, pose: "quieto", cara: "listo", mira: -0.6, t }); c.restore(); flecha(c, 742, 1820, 100, 3.1416, "#ff7a3d", { ancho: 40 }); if (o) { const k = entra(t, ONZE - 0.05); texto(c, 190, 1420, "11", 230 * k, { color: "#ffd23f", contorno: "#1f1b3d" }); flecha(c, 190, 1270, 150, -1.571, "#ffd23f", { ancho: 66, k }); } if (m) { const k = entra(t, QUATRE - 0.05); texto(c, 190, 1830, "4", 260 * k, { color: "#8fe05c", contorno: "#1f1b3d" }); flecha(c, 190, 1970, 130, 1.571, "#8fe05c", { ancho: 66, k }); } letrero(c, 540, 850, m ? "4 to the BACK" : o ? "11 to the FRONT" : "BEFORE takeoff", m ? 120 : o ? 108 : 108, { fondo: m ? "#8fe05c" : o ? "#ffd23f" : "#fff", k: entra(t, m ? QUATRE - 0.05 : o ? ONZE - 0.05 : f.desde + 0.05), ang: -0.03 });
  });
}
