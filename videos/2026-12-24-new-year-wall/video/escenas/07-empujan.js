// «So the Senate moved the first day of work. To January first.» Los senadores, en toga, empujan el calendario de piedra; las hojas pasan hacia atrás, MAR, FEB... ¡clac!, JAN 1.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SENADOR, calendario, confeti, estallido, polvo, sombra, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", EMPUJA = f.en("moved"), ENERO = f.en("january");
export function pinta(c, t) {
  const u = p.rango(t, EMPUJA - 0.2, ENERO), x = p.mezcla(560, 730, u) + 6 * Math.sin(t * 24) * (u > 0 && u < 1 ? 1 : 0), mes = t > ENERO ? "JAN" : u > 0.5 ? "FEB" : "MAR", ya = t > ENERO, [a, b] = tiembla(t, ENERO, 0.35, 34), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540 + a, y: 1060 + b, zoom: p.recorrido([[f.desde, 1.12], [EMPUJA, 1], [ENERO, 1.06], [f.hasta + 0.5, 1.16]])(t) }, () => {
    c.fillStyle = "#ffe9c9"; c.fillRect(-900, -900, 2900, 2600); e.objeto(c, (c) => { e.caja(c, -200, 560, 1480, 90, 10, "#ffffff"); for (let i = 0; i < 6; i++) { const X = -40 + i * 235; e.caja(c, X - 46, 650, 92, 940, 10, "#ffffff"); c.fillStyle = "#dfe4f2"; for (const d of [-20, 8]) c.fillRect(X + d, 690, 12, 860); e.caja(c, X - 66, 640, 132, 44, 10, "#ffffff"); } }); c.fillStyle = "#d9a878"; c.fillRect(-900, 1590, 2900, 1500); c.fillStyle = "#cf9a68"; for (let i = 0; i < 14; i++) c.fillRect(-900 + i * 220, 1590, 110, 1500);
    calendario(c, x, 1830, 1.15 + 0.08 * p.latido(t, ENERO + 0.08, 0.25), t, mes, "1", { boca: ya ? "risa" : "o", mira: ya ? 0 : -1, ang: u > 0 && u < 1 ? 0.05 : 0 }); for (const d of [0, 0.5]) if (u > 0 && u < 1) polvo(c, x + 290, 1830, 200, (t * 2.4 + d) % 1, { dir: 1 });
    [0, 1, 2].forEach((i) => { const X = x - 400 - i * 170, S = 1850 + (i % 2) * 30 - (ya ? 60 * Math.abs(Math.sin(t * 9 + i)) : 0); sombra(c, X, 1856 + (i % 2) * 30, 140); e.objeto(c, (c) => { const r = p.persona(c, e, { x: X, suelo: S, alto: 760, quien: SENADOR, pose: ya ? "arriba" : "empuja", cara: ya ? "contento" : "dolor", mira: 1, t: t + i * 0.3 }), [m, n] = r.cabeza, R = r.radio; for (let k = 0; k < 7; k++) { const A = Math.PI * (1.1 + k * 0.13); c.save(); c.translate(m + Math.cos(A) * R * 1.02, n + Math.sin(A) * R * 0.98); c.rotate(A + 1.2); e.pieza(c, (g) => p.ovalo(g, 0, 0, 13, 32), "#2fae66", { grosor: 5 }); c.restore(); } }); }); estallido(c, x, 1400, 560, p.rango(t, ENERO, ENERO + 0.16), "#ffffff"); confeti(c, 540, 1300, t, ENERO + 0.05);
  });
}
