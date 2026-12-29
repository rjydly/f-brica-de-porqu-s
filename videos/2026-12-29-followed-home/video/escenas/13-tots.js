// «And everybody turns around. The cook. The delivery guy. A grandma with a slice.» El pizzero, el repartidor y la abuela se giran, muy serios, hacia la ventana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, CUINER, REPARTIDOR, AVIA, dins, talloPizza, sombra, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", TOTS = f.en("everybody"), CUINA = f.en("cook"), REPARTIDO = f.en("delivery"), IAIA = f.en("grandma");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CUINA, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t); const g = t > TOTS + 0.1, L = [[CUINER, 200, 900, CUINA], [REPARTIDOR, 545, 940, REPARTIDO], [AVIA, 880, 860, IAIA]]; for (const [Q, x, alto, T] of L) { const b = p.latido(t, T, 0.35), viu = t > T - 0.1; sombra(c, x, 2046, 150); const r2 = gente(c, Q, { x, suelo: 2040 - 40 * b, alto: alto * (1 + 0.05 * b), pose: Q === AVIA ? "quieto" : viu ? "jarras" : "quieto", cara: g ? "enfado" : "normal", mira: g ? -0.95 : 0.4, t, manoI: Q === AVIA ? [745, 1700] : undefined }); if (Q === CUINER) { const [X, Y] = r2.cabeza, R = r2.radio; e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(X - R * 0.8, Y - R * 0.7); h.quadraticCurveTo(X - R * 1.2, Y - R * 1.7, X - R * 0.4, Y - R * 1.6); h.quadraticCurveTo(X, Y - R * 2, X + R * 0.4, Y - R * 1.6); h.quadraticCurveTo(X + R * 1.2, Y - R * 1.7, X + R * 0.8, Y - R * 0.7); h.closePath(); }, "#fff"); }); } if (Q === AVIA) talloPizza(c, 735, 1650, 0.62, -0.3 + 0.1 * w); } const i = t > IAIA - 0.4 ? 3 : t > REPARTIDO - 0.2 ? 2 : t > CUINA - 0.2 ? 1 : 0; letrero(c, 540, 850, ["everybody turns", "the cook", "the delivery guy", "GRANDMA"][i], [112, 140, 108, 146][i], { fondo: i === 3 ? "#ffd23f" : "#fff", k: entra(t, [TOTS - 0.1, CUINA - 0.1, REPARTIDO - 0.1, IAIA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
