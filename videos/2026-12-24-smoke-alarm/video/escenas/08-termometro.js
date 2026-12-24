// «Up at your eyes, the air can hit six hundred degrees. Down here, one hundred.» Un termómetro altísimo: arriba 600 °F al rojo entre el humo; la cámara baja al suelo: 100 °F y un ratoncito que pasa tan tranquilo con su maleta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cuarto, estallido, raton, techo, texto, tiembla, llama } from "../comun.js";
const f = voz.frase(8);
export const empieza = "up@8", SEIS = f.en("six"), ABAJO = f.en("down");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, ABAJO - 0.2, ABAJO + 0.35)), u = p.llega(p.rango(t, f.desde, SEIS + 0.2)), [a, b] = tiembla(t, SEIS, 0.5, 26), bol = p.mezcla(0.1, 0.92, u), k6 = t > SEIS - 0.05 ? p.rebota(p.rango(t, SEIS - 0.05, SEIS + 0.15)) : 0, T1 = ABAJO + 0.45, k1 = t > T1 ? p.rebota(p.rango(t, T1, T1 + 0.18)) : 0;
  p.pantalla(c, { x: 540 + a, y: p.mezcla(-300, 1190, v) + b, zoom: p.recorrido([[f.desde, 1.1], [SEIS, 1.02], [ABAJO, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    c.save(); c.translate(0, 0); cuarto(c, t, { luz: 0.4, suelo: 1760 }); c.restore(); c.fillStyle = "#6b2a36"; c.fillRect(-1200, -2200, 3500, 2300); techo(c, 180, t, { a: 0.6, col: "#3a3548" }); c.save(); c.globalAlpha = 0.35; c.fillStyle = "#ff7a3d"; for (let i = 0; i < 12; i++) { const q = (t * 0.8 + i / 12) % 1; p.circulo(c, ((i * 211) % 1080), 100 - 900 * q, 16 + (i % 3) * 9); c.fill(); } c.restore(); e.objeto(c, (c) => { e.caja(c, 170, -900, 190, 2640, 90, "#ffffff"); e.bola(c, 265, 1690, 130, "#ff3b4e"); c.fillStyle = "#e2e4f2"; c.fillRect(230, -840, 70, 2500); c.fillStyle = "#ff3b4e"; const top = p.mezcla(1660, -840, bol); c.fillRect(230, top, 70, 1700 - top); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 26; i++) c.fillRect(170, -800 + i * 94, i % 5 ? 34 : 62, 9); });
    if (k6 > 0) { texto(c, 700, -300, "600°F", 230, { color: "#ff5c3c", contorno: "#ffffff", k: k6 * (1 + 0.03 * Math.sin(t * 18)), ang: -0.05 }); estallido(c, 700, -300, 420, p.rango(t, SEIS - 0.05, SEIS + 0.16), "#ffe27a"); } if (k1 > 0) texto(c, 720, 1120, "100°F", 200, { color: "#7dffb0", contorno: "#1f1b3d", k: k1, ang: 0.04 }); const x = p.mezcla(1250, 560, p.rango(t, ABAJO, f.hasta + 0.5)); raton(c, x, 1850, 1.5, t, { dir: -1 }); e.objeto(c, (c) => { c.save(); c.translate(x + 190, 1800 - 8 * Math.abs(Math.sin(t * 20))); e.caja(c, -60, -50, 130, 100, 16, "#ff7a3d"); e.caja(c, -20, -80, 50, 34, 12, "#8a5a34"); c.restore(); }); techo(c, p.mezcla(180, 760, v), t, { a: 0.55 * v });
  });
}
