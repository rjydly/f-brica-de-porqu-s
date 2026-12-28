// «Quietly, push something heavy against it.» Teo empuja una cómoda contra la puerta, sin ruido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, habitacio, porta, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "quietly@7", EMPENY = f.en("push"), PESA = f.en("heavy"), ELLA = f.en("it");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, { x: 700 }); porta(c, 760, 1900, { clau: 1 }); const u = p.suaviza(p.rango(t, EMPENY - 0.1, FIN + 0.1)), x = p.mezcla(560, 760, u); sombra(c, x, 2050, 300); e.objeto(c, (c) => { e.caja(c, x - 270, 1530, 540, 500, 20, "#7a5cff"); for (let i = 0; i < 3; i++) { e.caja(c, x - 235, 1565 + i * 150, 470, 126, 12, "#9a83ff"); e.bola(c, x, 1628 + i * 150, 18, "#ffd23f"); } }); sombra(c, x - 400, 2056, 160); gente(c, TEOP, { x: x - 390, suelo: 2050, alto: 930, pose: "empuja", cara: "dolor", mira: 1, t }); letrero(c, 540, 850, t > PESA - 0.2 ? "block it" : "shhh...", 140, { fondo: t > PESA - 0.2 ? "#8fe05c" : "#fff", k: entra(t, t > PESA - 0.2 ? PESA - 0.1 : f.desde + 0.05), ang: -0.03 });
  });
}
