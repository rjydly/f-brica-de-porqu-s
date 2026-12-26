// «It's the menu from the pizza place. Nobody asks.» El papel, de cerca: es el menú de la pizzería. Pasa un compañero y saluda con respeto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, papel, sombra, letrero, SAMIR } from "../comun.js";
const f = voz.frase(4);
export const empieza = "it's@4", PIZZA = f.en("pizza"), NINGU = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.16], [PIZZA, 1.02], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, f.desde, f.desde + 0.35)), n = t > NINGU - 0.15; rayos(c, t, "#ffe08a", "#ffd76a", 1500); if (n) { const X = p.mezcla(-260, 230, p.llega(p.rango(t, NINGU - 0.15, NINGU + 0.3))); sombra(c, X, 2064, 170); gente(c, SAMIR, { x: X, suelo: 2060, alto: 1000, pose: "saluda", cara: "listo", mira: 0.8, t }); } c.save(); c.translate(n ? 700 : 540, 1560 + 500 * (1 - u)); c.rotate(0.05 * Math.sin(t * 3)); const k = (n ? 2.1 : 2.6) * (1 + 0.03 * w); papel(c, 0, 0, k, 0, t, { pizza: 1 }); c.restore(); if (t > PIZZA - 0.1) for (let i = 0; i < 6; i++) { const a = t * 0.9 + i * 1.047; e.objeto(c, (c) => e.pieza(c, (g) => p.estrella(g, (n ? 700 : 540) + Math.cos(a) * 440, 1560 + Math.sin(a) * 470, 5, 44, 20, a), "#fff")); } letrero(c, 540, 850, n ? "wow. so serious." : "TOP SECRET", n ? 100 : 124, { fondo: n ? "#fff" : "#ff4f5c", color: n ? undefined : "#fff", k: entra(t, n ? NINGU - 0.1 : f.desde + 0.15), ang: 0.03 });
  });
}
