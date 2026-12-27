// «Not enough air makes heat. And heat makes boom.» La rueda floja suda, se pone roja, tiembla; termómetro al máximo... ¡bum!
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, goma, trossos, sombra, tiembla, estallido, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "not@14", AIRE = f.en("air"), CALOR = f.en("heat"), BUM = f.en("boom");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CALOR, 1.08], [BUM, 1], [FIN + 0.4, 1.04]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const k = p.rango(t, AIRE, BUM - 0.05), n = t > BUM - 0.05, z = n ? tiembla(t, BUM, 0.6, 30) : [9 * k * Math.sin(t * 50), 0]; rayos(c, t * (1 + k), "#ffe08a", "#ffd06a", 1500); c.save(); c.translate(z[0], z[1]); if (!n) { sombra(c, 540, 2026, 380); goma(c, 540, 2010, 1.75, t, { pla: 0.42, gira: t * 8, col: k > 0.66 ? "#e23b2e" : k > 0.33 ? "#a8403f" : "#33324f", boca: k > 0.5 ? "o" : "mal", cejas: -0.9, mira: 0.4 * w }); for (let i = 0; i < 6; i++) { const q = (t * 1.4 + i / 6) % 1; c.fillStyle = "#6ac4f5"; p.circulo(c, 540 + (i % 2 ? 1 : -1) * (300 + 170 * q), 1560 + 40 * i - 120 * Math.sin(q * 3.1) + 200 * q, 18); c.fill(); } for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; c.fillStyle = "rgba(255,255,255," + 0.7 * (1 - q) * k + ")"; p.circulo(c, 340 + i * 100, 1480 - 300 * q, 24 + 40 * q); c.fill(); } } else { const q = p.rango(t, BUM - 0.05, BUM + 0.6); estallido(c, 540, 1650, 760, q, "#ff5c2e"); trossos(c, 540, 1650, q, 18, 620); sombra(c, 540, 2016, 300); goma(c, 540, 2010, 1.3, t, { pla: 1, boca: "mal", cejas: -0.9 }); } c.restore(); letrero(c, 540, 850, n ? "BOOM" : t > CALOR - 0.15 ? "+ HEAT" : "not enough air", n ? 190 : 122, { fondo: n ? "#ff3b4e" : t > CALOR - 0.15 ? "#ff9c5a" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? BUM - 0.05 : t > CALOR - 0.15 ? CALOR - 0.15 : AIRE - 0.2), ang: 0.03 });
  });
}
