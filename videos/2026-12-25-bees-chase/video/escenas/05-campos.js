// «That’s about four football fields. With you screaming on every one.» Desde arriba: cuatro campos seguidos; Bruno los cruza dejando un rastro y un «AAAH» en cada uno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, estallido, gente, nube, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "that's@5", CUATRO = f.en("four"), GRITA = f.en("screaming");
export function pinta(c, t) {
  const u = p.rango(t, CUATRO - 0.1, f.hasta + 0.1), w = Math.sin(t * 9), Y = (i) => 700 + i * 330, i0 = Math.min(3, Math.floor(u * 4)), q = u * 4 - i0, dir = i0 % 2 ? -1 : 1, x = dir > 0 ? p.mezcla(120, 960, q) : p.mezcla(960, 120, q), y = Y(i0) + 230;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 0.96], [CUATRO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#4aa84a"; c.fillRect(-900, -900, 2900, 3900); for (let i = 0; i < 4; i++) { const k = p.rebota(p.rango(t, f.desde - 0.4 + i * 0.12, f.desde - 0.2 + i * 0.12)); if (t <= f.desde - 0.4 + i * 0.12) continue; c.save(); c.translate(540, Y(i) + 140); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -500, -140, 1000, 290, 16, i % 2 ? "#6fd06a" : "#5fc45c")); c.fillStyle = "#fff"; for (let j = 0; j < 9; j++) c.fillRect(-404 + j * 100, -130, 8, 270); c.fillStyle = i % 2 ? "#4cc9f0" : "#ff7a3d"; c.fillRect(-494, -132, 80, 274); c.fillRect(414, -132, 80, 274); texto(c, 0, 10, String(i + 1), 210, { color: "rgba(255,255,255,0.8)" }); c.restore(); }
    for (let i = 0; i <= i0; i++) { const T = p.mezcla(CUATRO - 0.1, f.hasta + 0.1, (i + 0.35) / 4); if (t > T) texto(c, i % 2 ? 300 : 780, Y(i) + 70, "AAAH!", 120, { color: "#ffe27a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, T, T + 0.15)), ang: (i % 2 ? 0.1 : -0.1) + 0.03 * w }); } if (u > 0 && u < 1) { nube(c, x - dir * 190, y - 170, t, { n: 9, rx: 110, ry: 90, s: 0.3, dir }); gente(c, BRUNO, { x, suelo: y + 40, alto: 370, pose: "corre", ritmo: 1.9, cara: "grito", mira: dir, t }); }
  });
}
