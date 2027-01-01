// «They know. And then you see it. One light. Then ten.» Una luz, y luego diez, suben por la montaña.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PATRULLA, PATRULLA2, serra, cable, cadira, germans, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "they@13", SABEN = f.en("know"), UNA = f.en("One"), DEU = f.en("ten");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 1, y: 1820, pins: 0 }); c.strokeStyle = "rgba(110,124,200,0.9)"; c.lineWidth = 34; c.lineCap = c.lineJoin = "round"; const P = [[120, 2120], [900, 2010], [240, 1900], [820, 1830]]; c.beginPath(); P.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); const on = (u) => { const v = Math.min(0.999, Math.max(0, u)) * 3, i = Math.floor(v), k = v - i; return [p.mezcla(P[i][0], P[i + 1][0], k), p.mezcla(P[i][1], P[i + 1][1], k)]; }; cable(c, 540, 1090); cadira(c, 540, 1090, 0.62, t, {}, (c) => germans(c, t, { junts: 1, g: { cara: t > UNA - 0.1 ? "feliz" : "preocupado", miraY: 0.8 }, k: { cara: t > UNA - 0.1 ? "feliz" : "triste", miraY: 0.8 } })); for (let i = 0; i < 10; i++) { const T = i ? DEU - 0.3 + i * 0.07 : UNA - 0.15; if (t < T) continue; const [x, y] = on(0.62 - i * 0.068 + (t - UNA) * 0.07), k = p.rebota(p.rango(t, T, T + 0.25)); c.fillStyle = "rgba(255,230,120,0.28)"; p.circulo(c, x, y - 40, 78 * k + 6 * Math.sin(t * 6 + i)); c.fill(); gente(c, i % 2 ? PATRULLA2 : PATRULLA, { x, suelo: y + 20, alto: 150, pose: "camina", cara: "listo", t: t + i * 0.3 }); c.fillStyle = "#ffe98a"; p.circulo(c, x, y - 112, 15 * k); c.fill(); } letrero(c, 540, 850, t > DEU - 0.3 ? "then TEN!" : t > UNA - 0.15 ? "ONE light" : "they KNOW", t > DEU - 0.3 ? 166 : 168, { fondo: t > UNA - 0.15 ? "#ffd23f" : "#8fe05c", k: entra(t, t > DEU - 0.3 ? DEU - 0.25 : t > UNA - 0.15 ? UNA - 0.1 : SABEN - 0.15), ang: 0.03 });
  });
}
