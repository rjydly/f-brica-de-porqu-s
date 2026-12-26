// «She had never seen anybody work so hard. So she gave you a prize.» La jefa, emocionada, con lágrimas de cascada, entrega un regalo enorme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, JEFA, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "she@11", MAI = f.en("never"), DUR = f.en("hard"), PREMI = f.en("prize");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [DUR, 1.06], [PREMI - 0.2, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.en("so", 2) - 0.1, PREMI)); rayos(c, t, "#ffd6e6", "#ffcadf", 1500); corazones(c, t); sombra(c, 330, 2064, 180); const g = gente(c, JEFA, { x: 330, suelo: 2060, alto: 1080, pose: u > 0 ? "quieto" : "cuello", cara: u > 0.5 ? "contento" : "triste", mira: u > 0 ? 0.7 : 0, giro: 0.04 * w, t, ...(u > 0 ? { manoD: [540, 1660 + 10 * w], manoI: [430, 1700 + 10 * w] } : {}) }), [x, y] = g.cabeza, R = g.radio; c.fillStyle = "#6ac4f5"; for (const q of [-1, 1]) for (let i = 0; i < 5; i++) { const v = (t * 1.6 + i / 5) % 1; p.circulo(c, x + q * R * (0.5 + 0.5 * v), y + R * 0.25 - 60 * Math.sin(v * 3.1) + 260 * v * v, 17 * (1 - 0.5 * v)); c.fill(); } const X = p.mezcla(1350, 730, u), Y = 1830 + 10 * w; if (u > 0) { e.objeto(c, (c) => { e.caja(c, X - 190, Y - 210, 380, 340, 20, "#ff4f5c"); e.caja(c, X - 34, Y - 210, 68, 340, 0, "#ffd23f"); e.caja(c, X - 214, Y - 262, 428, 80, 16, "#ff6b76"); for (const q of [-1, 1]) e.pieza(c, (k) => p.ovalo(k, X + q * 74, Y - 312, 76, 46, q * 0.4), "#ffd23f"); e.bola(c, X, Y - 290, 34, "#ffc21f"); }); } letrero(c, 540, 850, t > PREMI - 0.3 ? "a prize!" : "such a hard worker", t > PREMI - 0.3 ? 140 : 92, { fondo: t > PREMI - 0.3 ? "#ffd23f" : "#fff", k: entra(t, t > PREMI - 0.3 ? PREMI - 0.3 : MAI), ang: -0.03 });
  });
}
