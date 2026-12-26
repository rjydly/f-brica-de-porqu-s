// «That's the whole trick. It even rhymes. Turn around, don't drown.» El coche y la señal amarilla cantan a dúo, con notas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, coche, nota, senal, sombra, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "that's@12", TRUCO = f.en("trick"), RIMA = f.en("rhymes"), GIRA = f.en("around"), AHOGA = f.en("drown");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [RIMA, 1.02], [GIRA, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const b = Math.abs(Math.sin(t * 8)), canta = t > f.en("turn") - 0.1; rayos(c, t * 3, "#ffd6e6", "#ffc6dc", 1500); c.fillStyle = "#ff9cc0"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 330, 1976, 250); sombra(c, 830, 1976, 130); coche(c, 330, 1970 - 26 * b, 0.86, t, { ang: 0.06 * Math.sin(t * 8), boca: canta ? (b > 0.5 ? "o" : "risa") : "feliz", mira: 0.6, cierra: canta && b > 0.6 ? 1 : 0 }); senal(c, 800, 1975, 1, t, { ang: 0.1 * Math.sin(t * 8 + 1), boca: canta ? (b < 0.5 ? "o" : "risa") : "feliz", mira: -0.6 });
    if (t > RIMA - 0.2) for (let i = 0; i < 6; i++) { const q = (t * 0.7 + i / 6) % 1; c.globalAlpha = Math.min(1, q * 6, (1 - q) * 4); nota(c, 160 + i * 150 + 40 * Math.sin(t * 3 + i), 1420 - 260 * q, 1.1, ["#7a5cff", "#ff5c5c", "#1f9ae0"][i % 3], 0.2 * Math.sin(t * 4 + i)); } c.globalAlpha = 1; if (canta) { letrero(c, 540, 850, "turn around", 122, { fondo: t > GIRA - 0.1 ? "#ffd23f" : "#fff", k: entra(t, f.en("turn") - 0.1), ang: -0.02 }); if (t > f.en("don't") - 0.1) letrero(c, 540, 1040, "don't drown", 122, { fondo: t > AHOGA - 0.1 ? "#ffd23f" : "#fff", k: entra(t, f.en("don't") - 0.1), ang: 0.02 }); }
  });
}
