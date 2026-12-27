// «And the toaster? Back to toast. Like nothing happened.» La tostadora silba mirando al techo; saltan dos tostadas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, torra, cuina, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", TORRADA = f.en('toast'), RES = f.en("nothing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TORRADA, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    cuina(c, t, { x: 90, y: 1900, a: "#ffe9a8", b: "#ffe39a" }); const u = Math.max(0, Math.sin(p.rango(t, TORRADA, TORRADA + 0.9) * Math.PI)); torra(c, 540, 1870 - 20 * u, 1.55, t, { boca: "o", cejas: -0.3, mira: 0.8 * Math.sin(t * 2), miraY: -0.9, ang: 0.03 * w, pan: 0.1 }); if (t > TORRADA && t < TORRADA + 0.9) for (const q of [-1, 1]) { c.save(); c.translate(540 + q * (120 + 130 * p.rango(t, TORRADA, TORRADA + 0.9)), 1400 - 330 * u); c.rotate(q * t * 5); e.objeto(c, (c) => { e.caja(c, -80, -90, 160, 180, 40, "#c98a4a"); e.caja(c, -56, -66, 112, 132, 26, "#ffe0ae"); }); c.restore(); } for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1, X = 760 + 170 * q + 26 * Math.sin(q * 8), Y = 1520 - 380 * q; e.objeto(c, (c) => { tira(c, [X + 24, Y, X + 24, Y - 90, X + 70, Y - 70], 12, "#8a7ae0"); e.bola(c, X, Y, 28, "#8a7ae0"); }); } letrero(c, 540, t > RES - 0.4 ? 900 : 850, t > RES - 0.4 ? "who, me?" : "doo dee doo", 126, { k: entra(t, t > RES - 0.4 ? RES - 0.4 : f.desde + 0.2), ang: -0.03 });
  });
}
