// «And roll. Over and over. Like a hot dog at a gas station.» Lola rueda en la plancha de una gasolinera, entre tres salchichas con mostaza que la saludan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, llama, salon, rueda, salchicha, sombra, rayas, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", RUEDA = f.en("roll"), VUELTA = f.en("over"), PERRITO = f.en("hot"), GASOLINA = f.en("gas");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [RUEDA, 1.03], [PERRITO - 0.2, 1.02], [PERRITO, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t * 6.5, n = t > f.en("like") - 0.05; if (!n) { salon(c, t); const x = 540 + 150 * Math.sin(t * 2.6); sombra(c, x, 1990, 380); rueda(c, x, 1870, 1.05, a, { t }); rayas(c, t, { y0: 1700, y1: 1950, n: 5 }); if (Math.cos(a) < 0.4) llama(c, x + 80, 1790, 150, t, { boca: "o", cejas: -0.7 }); letrero(c, 540, 870, "4. ROLL", 150, { fondo: "#8fe05c", k: entra(t, RUEDA - 0.1), ang: 0.03 }); return; }
    fondo(c, "#ff7a6b", "#ff6d5e", 2140, "#8a3f3a"); e.objeto(c, (c) => { e.caja(c, 30, 960, 1020, 1130, 50, "#dfe6f2"); e.caja(c, 80, 1010, 920, 1030, 30, "#4a4f6e"); for (let i = 0; i < 9; i++) e.caja(c, 90, 1040 + i * 112, 900, 60, 30, i % 2 ? "#c9cfe0" : "#aab2c8"); }); [0, 1, 3].forEach((i) => salchicha(c, 540, 1170 + i * 250, 0.96, a + i, t, { boca: i === 1 ? "risa" : "feliz" })); rueda(c, 560, 1670, 0.92, a + 0.4, { t }); c.fillStyle = "rgba(255,255,255,0.55)"; for (let i = 0; i < 5; i++) { const q = (t * 0.7 + i / 5) % 1; p.ovalo(c, 180 + i * 180 + 20 * Math.sin(t * 3 + i), 1040 - 160 * q, 22 * (1 - q) + 6, 40 * (1 - q)); c.fill(); } letrero(c, 540, 850, t > GASOLINA - 0.1 ? "2 for $3" : "hot dogs", 128, { fondo: "#ffd23f", k: entra(t, t > GASOLINA - 0.1 ? GASOLINA - 0.1 : f.en("like") - 0.05), ang: -0.03 });
  });
}
