// «Now, the good news. In the US, venomous snakes bite about seven thousand people a year. Around five die.» Un mar de caritas con tirita; el número sube a 7,000; solo cinco se apagan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, ojos } from "../comun.js";
const f = voz.frase(10);
export const empieza = "now@10", MUERDEN = f.en("bite"), MIL = f.en("thousand"), CINCO = f.en("five");
export function pinta(c, t) {
  const n = Math.round(70 * p.rango(t, MUERDEN - 0.3, MIL + 0.1)) * 100, d = t > CINCO - 0.05, w = Math.sin(t * 5), z = p.recorrido([[f.desde, 1.9], [MUERDEN, 1.5], [MIL, 1], [f.hasta + 0.4, 1.04]])(t), M = [16, 23, 38, 45, 60], S = ["#ffd2b0", "#eeb083", "#b97a50", "#7d4b32"];
  p.pantalla(c, { x: 540, y: 1150, zoom: z }, () => {
    c.fillStyle = "#3fa7a0"; c.fillRect(-900, -900, 2900, 3700); e.objeto(c, (c) => { for (let i = 0; i < 77; i++) { const X = -60 + (i % 11) * 120, Y = 1090 + Math.floor(i / 11) * 145, off = d && M.includes(i), h = off ? 0 : 12 * Math.abs(Math.sin(t * 6 + i * 1.3)); { e.bola(c, X, Y - h, 52, off ? "#6f7690" : S[(i * 7) % 4], { grosor: 7 }); if (!off) { c.save(); c.translate(X + 16, Y - h - 34); c.rotate(0.4); e.caja(c, -20, -8, 40, 16, 7, "#fff", { grosor: 4 }); c.restore(); } ojos(c, X, Y - h, 0.42, t + i, { boca: off ? "mal" : "feliz", cierra: off }); } } }); if (!d) letrero(c, 540, 840, n >= 100 ? n.toLocaleString("en-US") : "0", 210, { fondo: "#1f1b3d", color: "#ffe04a", k: t > MUERDEN - 0.35 ? p.rebota(p.rango(t, MUERDEN - 0.35, MUERDEN - 0.1)) : 0, ang: -0.03 + 0.01 * w }); else letrero(c, 540, 840, "5", 260, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, CINCO - 0.05, CINCO + 0.15)), ang: 0.04 * w });
  });
}
