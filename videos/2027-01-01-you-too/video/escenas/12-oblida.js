// «So the waiter forgot you before he got back to the kitchen.» El camarero cruza la puerta de la cocina y el recuerdo se le cae.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, CAMB, restaurant, corbati, sombra, texto, polvo, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", OBLIDA = f.en("forgot"), CUINA = f.en("kitchen");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    restaurant(c, t); const ob = 0.5 + 0.5 * Math.sin((t - CUINA) * 6) * Math.exp(-Math.max(0, t - CUINA) * 1.2); e.objeto(c, (c) => { e.caja(c, 700, 1180, 330, 800, 16, "#4a4f6a"); }); c.fillStyle = "#ffe7a8"; c.fillRect(716, 1196, 298, 774); e.objeto(c, (c) => { e.caja(c, 716, 1196, 298 * (0.55 + 0.35 * ob), 774, 10, "#c9cfe6"); }); c.fillStyle = "#8fd0f0"; p.circulo(c, 800, 1400, 56); c.fill(); const u = p.rango(t, f.desde, CUINA + 0.3), X = p.mezcla(180, 640, u); sombra(c, X, 2126, 170); const h = gente(c, CAMB, { x: X, suelo: 2120, alto: 980, pose: "camina", cara: "contento", mira: 0.7, t }); corbati(c, h); const d = Math.max(0, t - OBLIDA + 0.1), bx = d > 0 ? p.mezcla(180, 640, p.rango(OBLIDA, f.desde, CUINA + 0.3)) - 50 : X - 10, by = d > 0 ? Math.min(2050, 1120 + 1500 * d * d) : 1120 + 12 * Math.sin(t * 6); c.save(); c.translate(bx, by); c.rotate(by >= 2050 ? 0.12 : d * 0.9); e.objeto(c, (c) => e.caja(c, -150, -62, 300, 124, 40, "#fff")); texto(c, 0, 2, "you too", 72); c.restore(); if (by >= 2050) polvo(c, bx, 2110, 150, p.rango(t, OBLIDA + 0.72, OBLIDA + 1.2)); letrero(c, 540, 850, t > OBLIDA - 0.15 ? "he FORGOT" : "the WAITER", 150, { fondo: t > OBLIDA - 0.15 ? "#8fe05c" : "#fff", k: entra(t, t > OBLIDA - 0.15 ? OBLIDA - 0.1 : f.desde + 0.1), ang: -0.03 });
  });
}
