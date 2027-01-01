// «But it's okay. You don't have to be faster than the T. rex.» Nora, sin aire, sonríe: no hace falta ganar al T. rex.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NO, trex, carrer, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(11);
export const empieza = "but@11", OK = f.en("okay"), NO2 = f.en("don't"), REX = f.en("rex");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { x: 300 }); const n = t > NO2 - 0.1; trex(c, 210, 1990, 0.62, t, { pas: t * 4.2, boca: 0.15, ulls: "normal" }); if (n) prohibido(c, 260, 1680, 210, p.llega(p.rango(t, REX - 0.35, REX - 0.1))); sombra(c, 790, 2130, 170); gente(c, NO, { x: 790, suelo: 2124, alto: 920, pose: n ? "quieto" : "saluda", cara: n ? "listo" : "contento", sudor: !n, mira: -0.5, giro: 0.02 * Math.sin(t * 5), t }); letrero(c, 540, 850, n ? "not the T. REX" : "it's OKAY", n ? 120 : 176, { fondo: n ? "#fff" : "#8fe05c", k: entra(t, n ? REX - 0.4 : OK - 0.15), ang: -0.03 });
  });
}
