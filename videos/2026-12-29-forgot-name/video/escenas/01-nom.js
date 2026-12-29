// «Why do you forget someone's name one second after they say it?» Samir se presenta; la etiqueta con su nombre echa a volar mientras Teo la mira irse.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, DANIEL, festa, etiqueta, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, OBLIDES = f.en("forget"), NOM = f.en("name"), SEGON = f.en("second"), DIU = f.en("say");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [SEGON, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); const u = p.rango(t, OBLIDES, SEGON), v = p.rango(t, SEGON, FIN + 0.2); sombra(c, 790, 2086, 190); sombra(c, 290, 2086, 190); gente(c, DANIEL, { x: 790, suelo: 2080, alto: 1000, pose: "saluda", cara: "contento", mira: -0.8, habla: true, t }); gente(c, TEO, { x: 290, suelo: 2080, alto: 980, pose: "quieto", cara: t > SEGON - 0.1 ? "susto" : t > OBLIDES ? "duda" : "contento", mira: t > OBLIDES ? 0.4 : 0.9, miraY: t > OBLIDES ? -0.9 * u : 0, t }); const X = p.mezcla(790, 500, u) + 30 * Math.sin(t * 5) * u, Y = p.mezcla(1760, 1130, u) - 60 * v; etiqueta(c, X, Y, p.mezcla(0.42, 0.62, u), "DANIEL", { ang: 0.18 * Math.sin(t * 7) * u }); if (u > 0) for (const q of [-1, 1]) { c.save(); c.translate(X + q * 140, Y - 40); c.rotate(q * (0.5 + 0.5 * Math.sin(t * 22))); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, q * 60, -16, 70, 30, q * -0.3), "#fff")); c.restore(); } letrero(c, 540, 850, t > DIU - 0.4 ? "who are you??" : t > SEGON - 0.2 ? "1 SECOND later" : "that NAME", 122, { fondo: t > DIU - 0.4 ? "#ff3b4e" : t > SEGON - 0.2 ? "#ffd23f" : "#fff", color: t > DIU - 0.4 ? "#fff" : undefined, k: entra(t, t > DIU - 0.4 ? DIU - 0.2 : t > SEGON - 0.2 ? SEGON - 0.1 : 0.05), ang: -0.03 });
  });
}
