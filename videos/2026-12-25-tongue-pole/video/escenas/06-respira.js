// «So stop. And breathe. Really. Warm breath, right on the metal.» Teo para, respira hondo y echa vaho caliente; la farola se pone colorada; los cubitos sudan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEU, calle, farola, hielo, letrero, pegado, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", PARA = f.en("stop"), RESPIRA = f.en("breathe"), ALIENTO = f.en("warm");
export function pinta(c, t) {
  const g = t > RESPIRA - 0.1, u = p.rango(t, RESPIRA, f.hasta), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PARA, 1], [ALIENTO, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    calle(c, t); sombra(c, 800, 2004, 150); farola(c, 800, 2000, 1.12, t, { boca: u > 0.4 ? "feliz" : "raya", roja: u, mira: -0.7, cejas: u > 0.4 ? -0.4 : 0 }); const r = pegado(c, TEU, { x: 420, suelo: 2000, alto: 940, pose: g ? "quieto" : "saluda", cara: g ? "ahogo" : "susto", mira: 0.8, giro: 0.06 + 0.02 * w, t }, 728, { w: 56 }), y = r.boca[1]; if (g) { for (let i = 0; i < 9; i++) { const q = (t * 0.9 + i / 9) % 1; c.fillStyle = `rgba(255,${200 - 50 * q | 0},${170 - 70 * q | 0},${0.75 * (1 - q)})`; p.circulo(c, p.mezcla(r.boca[0] + 40, 740, q), y + 84 - 30 * Math.sin(q * 3 + i), 22 + 40 * q); c.fill(); } } for (let i = 0; i < 3; i++) hielo(c, 710, y + 14 + i * 60 - 40, 0.34 * (1 - 0.35 * u), t, { boca: g ? "o" : "risa", cejas: g ? -0.8 : 0.8, mira: -0.6 }); if (g) { c.fillStyle = "#5cc0ff"; for (let i = 0; i < 4; i++) { const q = (t * 1.2 + i / 4) % 1; p.ovalo(c, 700 + i * 12, y + 100 + 260 * q, 9, 17); c.fill(); } } letrero(c, 540, 870, t > ALIENTO - 0.2 ? "hhhhaaaah" : g ? "breathe" : "STOP", 126, { fondo: t > ALIENTO - 0.2 ? "#ffb52e" : g ? "#bfe8ff" : "#ff5c5c", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, t > ALIENTO - 0.2 ? ALIENTO - 0.2 : g ? RESPIRA - 0.1 : PARA - 0.15, (t > ALIENTO - 0.2 ? ALIENTO - 0.2 : g ? RESPIRA - 0.1 : PARA - 0.15) + 0.2)), ang: -0.03 });
  });
}
