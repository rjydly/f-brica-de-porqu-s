// «Minute one. Nothing happens. The sun looks fine. The sun is lying.» El Sol silba y mira a otro lado; detrás de la espalda, un montón de pañuelos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, estallido, gente, letrero, sol, sombra, texto, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "minute@3", NADA = f.en("nothing"), BIEN = f.en("fine"), MIENTE = f.en("lying");
export function pinta(c, t) {
  const m = t > MIENTE - 0.35, k = m ? p.rebota(p.rango(t, MIENTE - 0.35, MIENTE)) : 0, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: m ? 1080 : 1140, zoom: m ? p.recorrido([[MIENTE - 0.35, 1.06], [f.hasta + 0.4, 1.18]])(t) : p.recorrido([[f.desde, 1.1], [BIEN, 1]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { p.nube(c, ((((i * 420 + t * 40) % 1900) + 1900) % 1900) - 400, 1330 + ((i * 170) % 260), 260, 100); c.fill(); } c.fillStyle = "#6fcf74"; c.fillRect(-900, 1760, 2900, 1700); if (k > 0) for (let i = 0; i < 7; i++) { const g = -0.5 + i * 0.7; e.objeto(c, (c) => { c.save(); c.translate(540 + 400 * k * Math.cos(g), 1010 + 330 * k * Math.sin(g)); c.rotate(g + 0.1 * w); e.pieza(c, (h) => p.poligonoRedondo(h, [[-80, -50], [-10, -80], [80, -44], [60, 50], [-20, 76], [-84, 40]], 18), "#fff"); c.restore(); }); } sol(c, 540 + 8 * w, 1010, 260, t, { boca: m ? "raya" : "o", mira: m ? 0.9 * Math.sin(t * 5) : 0.9, miraY: m ? 0 : -0.7, nariz: 1, cejas: m ? -0.7 : 0, ang: 0.05 * w }); if (!m) for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; texto(c, 740 + 240 * u, 1080 - 250 * u + 26 * Math.sin(t * 5 + i), "♪", 120, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * u) }); } sombra(c, 540, 2036, 170); gente(c, TEO, { x: 540, suelo: 2030, alto: 680, pose: m ? "jarras" : "camina", cara: m ? "duda" : "contento", mira: m ? 0 : 1, miraY: m ? -1 : 0, giro: 0.04 * w, t }); if (t > NADA - 0.1 && !m) letrero(c, 200, 1480, "1 min", 110, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, NADA - 0.1, NADA + 0.1)), ang: -0.06 }); if (t > MIENTE - 0.05) letrero(c, 540, 1740, "LIAR", 150, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, MIENTE - 0.05, MIENTE + 0.12)), ang: -0.07 });
  });
}
