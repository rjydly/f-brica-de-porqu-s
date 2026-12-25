// «About to hit something, and your car has anti-lock brakes? Then press hard, and keep steering.» Un muñeco de nieve en medio; chapa «ABS»; pisa fuerte y el coche lo esquiva.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, coche, gente, hielera, letrero, nieva, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "about@10", CHOCA = f.en("hit"), ABS = f.en("brakes"), FUERTE = f.en("press"), GIRA = f.en("steering");
export function pinta(c, t) {
  const g = t > FUERTE - 0.15, w = Math.sin(t * 7), u = p.suaviza(p.rango(t, FUERTE, f.hasta)), X = p.recorrido([[f.desde, 130], [CHOCA, 330], [FUERTE, 380], [f.hasta, 860]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CHOCA, 1], [FUERTE, 1.04], [f.hasta + 0.4, 1.06]])(t) }, () => {
    hielera(c, t, { avance: X * 1.2 }); const muñeco = () => { const x = p.mezcla(890, 300, u), Y = 1960; sombra(c, x, Y + 4, 150); e.objeto(c, (c) => { for (const q of [-1, 1]) tira(c, [x + q * 90, Y - 260, x + q * 200, Y - 360 - 20 * w * q], 18, "#8a5a34"); e.bola(c, x, Y - 110, 130, "#fff"); e.bola(c, x, Y - 330, 105, "#fff"); e.caja(c, x - 80, Y - 260, 160, 40, 16, "#e8334f"); e.caja(c, x - 100, Y - 450, 200, 26, 8, "#2b2a45"); e.caja(c, x - 64, Y - 560, 128, 116, 10, "#2b2a45"); }); ojos(c, x, Y - 350, 0.85, t, { boca: g ? "risa" : "o", cejas: g ? 0 : -0.9, mira: g ? 0.8 : -0.8 }); }; muñeco(); coche(c, X, 2030 + 100 * Math.sin(u * 3.14), 0.86, t, { ang: 0.1 * Math.sin(u * 6.28) + (g ? 0.012 * Math.sin(t * 60) : 0.05 * w), gira: g ? Math.floor(t * 12) * 0.4 : 0, boca: g ? "raya" : "o", cejas: g ? 0.8 : -0.9, mira: 0.9, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "quieto", cara: g ? "listo" : "grito", mira: 0.9, t }) }); nieva(c, t, 30, -200); const T = t > GIRA - 0.3 ? ["and steer!", GIRA - 0.3, "#8fe05c"] : g ? ["PRESS!", FUERTE - 0.15, "#ff8a3c"] : t > ABS - 0.7 ? ["ABS", ABS - 0.7, "#ffd23f"] : ["uh-oh", CHOCA - 0.2, "#fff"]; letrero(c, 540, 870, T[0], T[0] === "ABS" ? 170 : 128, { fondo: T[2], k: p.rebota(p.rango(t, T[1], T[1] + 0.2)), ang: -0.03 });
  });
}
