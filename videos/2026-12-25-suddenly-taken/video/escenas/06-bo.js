// «You’ve never tried either. But you already know which one is good.» Las dos cartas con interrogantes; todos corren al de la cola y dejan al otro llorando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, estrella5, gente, letrero, local, polvo, sombra, texto } from "../comun.js";
import { calle } from "./05-locals.js";
const f = voz.frase(6);
export const empieza = "you've@6", NUNCA = f.en("never"), SABES = f.en("know"), BUENO = f.en("good");
export function pinta(c, t) {
  const n = t > SABES - 0.3, w = Math.sin(t * 6), u = p.rango(t, SABES - 0.3, BUENO + 0.2);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.1], [SABES, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    calle(c, t); local(c, 275, 1570, 0.94, t, { col: "#7d88b0" }); local(c, 805, 1570, 0.94, t, { lleno: 1 }); if (!n) { for (const x of [275, 805]) texto(c, x, 880 + 16 * Math.sin(t * 6 + x), "?", 190, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde, f.desde + 0.2)) }); sombra(c, 540, 2096, 160); gente(c, LOLA, { x: 540, suelo: 2090, alto: 860, pose: "piensa", cara: "duda", mira: Math.sin(t * 4), giro: 0.04 * w, t }); return; } for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; c.fillStyle = "#6fc3ff"; p.ovalo(c, 205 + (i % 2) * 140, 1210 + 330 * q, 16, 24); c.fill(); } [[BRUNO, 0], [IRIS, 1], [ABUELO, 2], [LOLA, 3]].forEach(([g, i]) => { const x = p.mezcla(-60 - i * 180, 1010 - i * 165, p.suaviza(u)); sombra(c, x, 2036, 120); if (u < 1) polvo(c, x - 90, 2030, 120, (t * 2.6 + i * 0.3) % 1, { dir: -1 }); gente(c, g, { x, suelo: 2030, alto: 680, pose: u < 1 ? "corre" : "arriba", ritmo: 1.4, cara: "feliz", mira: u < 1 ? 1 : 0.6, t: t + i * 0.2 }); }); for (let i = 0; i < 5; i++) estrella5(c, 625 + i * 90, 880, 48, p.rebota(p.rango(t, BUENO - 0.3 + i * 0.07, BUENO - 0.1 + i * 0.07)), t);
  });
}
