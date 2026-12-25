// «It looks ridiculous. But in a study, the chair pushed harder than your own hands.» Un gimnasio: pulso entre la silla y dos manos con cara; gana la silla, medalla y confeti; el gato pone nota.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, confeti, estallido, gato, letrero, ojos, rayos, silla, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "it@10", RIDI = f.en("ridiculous"), SILLA = f.en("chair"), MAS = f.en("harder"), MANOS = f.en("hands");
export function pinta(c, t) {
  const n = t > SILLA - 0.6, g = p.suaviza(p.rango(t, MAS - 0.1, MAS + 0.25)), w = Math.sin(t * 24) * (1 - g), a = -0.12 * w * 0.4 - 1.15 * g;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [RIDI, 1.02], [SILLA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, n ? "#8a3fb0" : "#3f4c8c", n ? "#964bbc" : "#4a579a", 1300); if (!n) { gato(c, 540, 1950, 1.55, t, { mira: 0.6 * Math.sin(t * 3) }); letrero(c, 540, 900, "2 / 10", 200, { fondo: "#fff", color: "#ff3b4e", k: p.rebota(p.rango(t, RIDI - 0.3, RIDI - 0.05)), ang: -0.06 + 0.02 * Math.sin(t * 6) }); return; } silla(c, 250, 1990, 1.05, t, { brazos: 0, boca: g > 0.5 ? "risa" : "raya", mira: 0.8, cejas: g > 0.5 ? 0 : 1 }); e.objeto(c, (c) => { e.caja(c, 190, 1720, 720, 70, 16, "#c98a52"); e.caja(c, 240, 1790, 50, 320, 8, "#a8703c"); e.caja(c, 810, 1790, 50, 320, 8, "#a8703c"); for (const q of [0, 1]) { c.save(); c.translate(800 + q * 170, 1440 + q * 40 + 120 * g); c.scale(0.82, 0.82); c.rotate((q ? 0.2 : -0.1) + 0.3 * g); e.caja(c, -60, 60, 120, 260, 40, "#ff7a3d"); e.caja(c, -84, -80, 168, 180, 56, "#eeb083"); for (let i = 0; i < 4; i++) e.caja(c, -80 + i * 42, -170, 36, 120, 18, "#eeb083"); ojos(c, 0, 10, 0.8, t, { boca: g > 0.5 ? "mal" : "raya", mira: -0.8, cejas: g > 0.5 ? -0.9 : 0.9 }); c.restore(); } const P = [560 + 210 * Math.sin(-a) , 1700 - 230 * Math.cos(a)]; tira(c, [390, 1520, 440, 1700, P[0] - 20, P[1]], 62, "#c98a52"); tira(c, [800, 1560 + 90 * g, 720, 1700, P[0] + 20, P[1]], 62, "#eeb083"); e.bola(c, P[0], P[1], 66, "#e0a56a"); }); if (t > MANOS - 0.15) { letrero(c, 540, 860, "CHAIR WINS", 130, { fondo: "#ffd23c", color: "#1f1b3d", k: p.rebota(p.rango(t, MANOS - 0.15, MANOS + 0.05)), ang: -0.04 }); confeti(c, 540, 1000, t, MANOS - 0.15); }
  });
}
