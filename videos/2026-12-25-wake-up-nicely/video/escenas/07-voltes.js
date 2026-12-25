// «Then the wave went around the whole planet. More than three times. In case anyone was still asleep.» La Tierra intenta dormir con antifaz de sueño; la onda le da vueltas, cada vez más mareada; contador.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { espacio, letrero, onda, tierra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "then@7", PLANETA = f.en("planet"), TRES = f.en("three"), DORMIDO = f.en("asleep");
export function pinta(c, t) {
  const v = 3.35 * p.rango(t, f.desde - 0.1, f.hasta + 0.3), a = -Math.PI / 2 + v * Math.PI * 2, R = 400, n = Math.min(3, Math.floor(v) + 1), d = p.rango(t, TRES, f.hasta), W = Math.abs(((a + Math.PI / 2) % 6.283));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.03], [PLANETA, 1], [TRES, 1.03], [f.hasta + 0.4, 1.06]])(t) }, () => {
    espacio(c, t); c.strokeStyle = "rgba(143,232,255,0.4)"; c.lineWidth = 14; for (let i = 0; i < 4; i++) { p.circulo(c, 540, 1500, 330 + i * 30 + 10 * Math.sin(t * 7 - i)); c.stroke(); } const des = t > f.en("in") - 0.1 || W < 0.7 || W > 5.6; tierra(c, 540, 1500, 270, t, { ang: 0.03 * Math.sin(t * 20) * (des ? 1 : 0), boca: des ? "mal" : "raya", cejas: des ? 0.9 : 0, cierra: des ? 0 : 1, mira: Math.cos(a) * 0.9 }); onda(c, 540 + Math.cos(a) * (R - 90), 1500 + Math.sin(a) * (R - 90), 0.62, t, { ang: a + Math.PI / 2, anda: 1, marea: v > 1.5 ? 1 : 0, boca: "risa" }); letrero(c, 540, 850, d > 0 && n >= 3 ? "3+ laps" : `lap ${n}`, 118, { fondo: "#8fe8ff", k: 1 + 0.14 * p.latido(v % 1, 0.02, 0.12), ang: -0.03 }); void DORMIDO;
  });
}
