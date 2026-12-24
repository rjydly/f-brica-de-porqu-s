// «Two auction houses want them. And he can’t choose.» Dos subastadores tiran del jefe, uno de cada brazo: se estira como un chicle y vuelve; no sabe a quién mirar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AZUL, JEFE, ROJO, galeria, cuadro, sombra, texto, traje, polvo } from "../comun.js";
const f = voz.frase(4);
export const empieza = "two@4", QUIEREN = f.en("want"), NO = f.en("can't"), ELIGE = f.en("choose");
export function pinta(c, t) {
  const tira = p.rango(t, QUIEREN - 0.2, QUIEREN + 0.2), v = Math.sin(t * 6) * tira, x = 540 + 90 * v, w = Math.sin(t * 9), S = 1840, D = p.recorrido([[f.desde, 560], [QUIEREN - 0.1, 330], [f.hasta + 0.5, 390]])(t);
  p.pantalla(c, { x: 540, y: 1050, zoom: p.recorrido([[f.desde, 0.96], [QUIEREN, 1.04], [NO, 1.08], [f.hasta + 0.5, 1.16]])(t) }, () => {
    galeria(c, t); cuadro(c, 180, 760, 0.6, t, 0, { ang: 0.06 * w, mira: 1 }); cuadro(c, 900, 760, 0.6, t, 2, { ang: -0.06 * w, mira: -1 });
    for (const q of [-1, 1]) if (tira > 0) { for (const [k, W] of [["#1f1b3d", 70], [JEFE.ropa, 50]]) { c.strokeStyle = k; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(x + q * 70, S - 440); c.quadraticCurveTo(x + q * 170, S - 420 + 26 * w, 540 + q * (D - 120) + 24 * v, S - 430); c.stroke(); } e.bola(c, 540 + q * (D - 110) + 24 * v, S - 430, 36, "#ffd2b0"); }
    sombra(c, x, S + 6, 160); traje(c, JEFE, { x, suelo: S - 14 * Math.abs(v), alto: 860, pose: "quieto", cara: t > NO ? "preocupado" : "susto", mira: Math.sin(t * 7), giro: 0.1 * v, t, manoI: tira > 0 ? [x - 60, S - 400] : undefined, manoD: tira > 0 ? [x + 60, S - 400] : undefined });
    [[-1, ROJO, "#ffffff"], [1, AZUL, "#ffd23c"]].forEach(([q, quien, corbata]) => { const X = 540 + q * D + 30 * v; sombra(c, X, S + 26, 160); polvo(c, X, S + 20, 130, (t * 2 + (q > 0 ? 0.5 : 0)) % 1, { dir: q }); traje(c, quien, { x: X, suelo: S + 20, alto: 840, corbata, pose: "quieto", cara: "enfado", mira: -q, giro: q * (0.16 + 0.06 * v * q), t: t + q, manoI: q > 0 ? [X - 150, S - 400] : [X - 110, S - 320 + 30 * w], manoD: q > 0 ? [X + 110, S - 320 + 30 * w] : [X + 150, S - 400] }); });
    if (t > NO) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.09; texto(c, x + 170 * Math.cos(a), S - 920 + 40 * Math.sin(a), "?", 120, { color: "#ffd23c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NO + i * 0.08, NO + 0.2 + i * 0.08)) }); }
  });
}
