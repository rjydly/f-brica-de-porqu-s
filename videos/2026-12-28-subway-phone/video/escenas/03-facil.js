// «It looks easy. One jump down. One jump up.» Iris imagina el salto: una línea de puntos baja y sube.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, andana, pantalla, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(3);
export const empieza = "it@3", FACIL = f.en("easy"), BAIXA = f.en("down"), PUJA = f.en("up");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [BAIXA, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); c.fillStyle = "rgba(190,235,255,0.35)"; p.ovalo(c, 800, 1480, 190 + 12 * w, 84); c.fill(); movil(c, 800, 1480, 0.36, t, { ang: 1.35, dentro: pantalla }); const cam = (a, b, u, h) => [p.mezcla(a[0], b[0], u), p.mezcla(a[1], b[1], u) - h * Math.sin(u * 3.14)], P = [[430, 1800], [660, 1560], [930, 1800]], one = f.en("one"), dos = f.en("one", 2), u1 = p.rango(t, one - 0.05, BAIXA + 0.2), u2 = p.rango(t, dos - 0.05, PUJA + 0.2); c.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { const q = i / 8; if (u1 > 0 && q <= u1) { const [X, Y] = cam(P[0], P[1], q, 260); p.circulo(c, X, Y, 15); c.fill(); } if (u2 > 0 && q <= u2) { const [X, Y] = cam(P[1], P[2], q, 300); p.circulo(c, X, Y, 15); c.fill(); } } if (u1 > 0) { const [X, Y] = u2 > 0 ? cam(P[1], P[2], u2, 300) : cam(P[0], P[1], u1, 260); c.save(); c.globalAlpha = 0.6; gente(c, IRIS, { x: X, suelo: Y + 60, alto: 430, pose: "salta", cara: "contento", mira: 1, t }); c.restore(); } sombra(c, 240, 2046, 170); gente(c, IRIS, { x: 240, suelo: 2040, alto: 940, pose: "piensa", cara: "duda", mira: 0.9, miraY: 0.3, t }); letrero(c, 540, 850, t > one - 0.05 ? (t > dos - 0.05 ? "and up" : "down...") : "looks EASY", 136, { fondo: t > one - 0.05 ? "#fff" : "#8fe05c", k: entra(t, t > dos - 0.05 ? dos : t > one - 0.05 ? one : FACIL - 0.2), ang: -0.03 });
  });
}
