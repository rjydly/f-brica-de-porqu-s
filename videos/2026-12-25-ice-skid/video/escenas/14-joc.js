// «Send this to the friend who drives in the snow like it’s a video game.» Teo conduce con un mando y gafas de sol; fuera, monedas y vidas; el árbol espera, ilusionado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, arbol, coche, gente, hielera, letrero, nieva, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", NIEVE = f.en("snow"), JUEGO = f.en("game");
export function pinta(c, t) {
  const w = Math.sin(t * 7), g = t > JUEGO - 0.5, v = t - f.desde;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NIEVE, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    hielera(c, t, { avance: v * 900, a: "#8f7ae8", b: "#a48ff2" }); for (let i = 0; i < 6; i++) { const x = ((i * 300 - v * 900) % 1800 + 1800) % 1800 - 300, y = 1330 - 90 * Math.sin(i * 1.3); c.save(); c.translate(x, y); c.scale(Math.cos(t * 6 + i), 1); e.objeto(c, (c) => e.bola(c, 0, 0, 48, "#ffd23f")); c.restore(); } arbol(c, p.recorrido([[f.desde, 1500], [NIEVE, 1300], [f.hasta + 0.4, 930]])(t), 1950, 0.8, t, { boca: "risa", mira: -0.8, manoI: [-280, -480 + 50 * w], manoD: [240, -480 - 50 * w] }); coche(c, 400, 2050 - 60 * Math.abs(Math.sin(v * 3)), 1.12, t, { ang: 0.12 * Math.sin(v * 3 + 1), gira: t * 14, boca: "risa", mira: 0.9, dentro: (c) => { const r = gente(c, TEO, { x: 0, suelo: 60, alto: 440, pose: "quieto", cara: "contento", mira: 0.6, giro: 0.1 * w, t, manoI: [-44, -196], manoD: [44, -196] }); e.objeto(c, (c) => { e.caja(c, -62, -222, 124, 40, 18, "#2b2a45"); e.caja(c, r.cabeza[0] - 58, r.cabeza[1] - 20, 52, 28, 10, "#1f1b3d"); e.caja(c, r.cabeza[0] + 6, r.cabeza[1] - 20, 52, 28, 10, "#1f1b3d"); }); } }); nieva(c, t, 30, -600); letrero(c, 540, 880, g ? "GAME OVER?" : "LEVEL 1", 128, { fondo: g ? "#ff5c5c" : "#2b2a45", color: "#fff", k: p.rebota(p.rango(t, g ? JUEGO - 0.5 : f.desde + 0.15, (g ? JUEGO - 0.5 : f.desde + 0.15) + 0.2)), ang: -0.03 }); texto(c, 540, 1100, `score ${Math.max(0, Math.floor(v * 340))}`, 70, { color: "#ffd23f", contorno: "#1f1b3d" });
  });
}
