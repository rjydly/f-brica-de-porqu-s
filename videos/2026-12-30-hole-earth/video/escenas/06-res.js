// «And you weigh nothing. Because from here, every direction is up.» Bruno flota sin peso; cuatro flechas de «up» en todas direcciones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", RES = f.en("nothing"), CADA = f.en("every"), AMUNT = f.en("up");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#ff9a4a"; c.fillRect(-900, -900, 2900, 3800); for (const [R, col] of [[820, "#ffac52"], [600, "#ffc25c"], [390, "#ffe08a"]]) { c.fillStyle = col; p.circulo(c, 540, 1560, R * (1 + 0.02 * w)); c.fill(); } const g = 0.5 * Math.sin(t * 0.9); c.save(); c.translate(540, 1560); c.rotate(g); bru(c, { x: 0, suelo: 330 + 14 * w, alto: 700, pose: "arriba", cara: t > CADA ? "duda" : "feliz", mira: Math.sin(t * 2), t }); c.restore(); if (t > CADA - 0.2) for (let i = 0; i < 4; i++) { const k = entra(t, CADA - 0.15 + i * 0.13), a = -1.571 + i * 1.571, rx = i % 2 ? 300 : 0, ry = i % 2 ? 0 : 390, X = 540 + Math.cos(a) * rx, Y = 1560 + Math.sin(a) * ry; if (k <= 0) continue; flecha(c, X, Y, 130 + 12 * w, a, "#ff3b4e", { ancho: 60, k }); texto(c, X + (i % 2 ? Math.cos(a) * 80 : 100), Y + (i % 2 ? -80 : Math.sin(a) * 70), "UP", 84 * k, { color: "#fff", contorno: "#1f1b3d" }); } const n = t > CADA - 0.2; letrero(c, 540, 850, n ? "every way is UP" : "you weigh ZERO", 112, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? CADA - 0.1 : RES - 0.3), ang: -0.03 });
  });
}
