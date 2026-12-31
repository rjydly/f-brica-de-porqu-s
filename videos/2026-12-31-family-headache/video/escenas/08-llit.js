// «So right now, the bed looks perfect. Don't.» La cama, iluminada, tiende las sábanas a Teo; stop.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, sombra, texto, letrero, prohibido } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", LLIT = f.en("bed"), PERF = f.en("perfect"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a3785"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "rgba(255,236,170,0.2)"; p.poligono(c, [[560, -100], [800, -100], [1130, 2160], [330, 2160]]); c.fill(); c.fillStyle = "#2d2a6b"; c.fillRect(-900, 2040, 2900, 1200); const b = 8 * Math.sin(t * 2.4); e.objeto(c, (c) => { e.caja(c, 400, 1300, 640, 700, 50, "#a8703c"); e.caja(c, 470, 1420 + b * 0.4, 500, 210, 80, "#fff"); e.caja(c, 380, 1620 + b, 680, 420, 50, "#a895ff"); e.caja(c, 380, 1600 + b, 680, 110, 40, "#fff"); }); const n = t > NO - 0.05, X = 200 + (n ? 0 : 40 * p.rango(t, LLIT, NO)); sombra(c, X, 2126, 160); gente(c, JO, { x: X, suelo: 2120, alto: 920, pose: n ? "quieto" : "camina", ritmo: 0.4, cara: n ? "susto" : "dormido", mira: n ? 0 : 0.7, giro: n ? -0.06 : 0.07, t }); if (n) prohibido(c, 720, 1660, 270, entra(t, NO)); else for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 720 + 130 * q, 1360 - 200 * q, "z", 80 + 60 * q, { color: "#fff", contorno: "#1f1b3d" }); c.globalAlpha = 1; } letrero(c, 540, 850, n ? "DON'T." : "so COZY...", n ? 200 : 144, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? NO : LLIT - 0.15), ang: -0.03 });
  });
}
