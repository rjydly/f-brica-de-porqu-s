// «He looks approachable, so people actually dare to talk to him.» Teo saluda desde su mesa y la gente llega corriendo, uno por palabra, hasta que no cabe nadie más.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, SAMIR, TEO, interiorClub, letrero, mesaRedonda, polvo, refresco } from "../comun.js";
const f = voz.frase(9);
export const empieza = "he@9", ENTRAN = [f.en("so"), f.en("people"), f.en("actually"), f.en("dare")], HABLAN = f.en("talk");
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 1010], [ENTRAN[0], 1010], [HABLAN, 1000]])(t), zoom: p.recorrido([[f.desde, 1.5], [ENTRAN[0] - 0.1, 1.42], [ENTRAN[1] + 0.2, 1.02]])(t) }, () => {
    interiorClub(c, t, { sofa: true });
    const bote = (k) => 26 * Math.abs(Math.sin(t * 9 + k));
    // los de atrás
    const S = [[SAMIR, -1, 265, 800, 1540], [LOLA, 1, 815, 800, 1540], [NORA, -1, 130, 800, 1740], [IRIS, 1, 950, 800, 1740]];
    const pinta1 = ([q, l, X, al, su], i) => { const T = ENTRAN[i], u = p.llega(p.rango(t, T - 0.12, T + 0.32)); if (u <= 0) return; const llegado = u >= 1, x = p.mezcla(l < 0 ? -350 : 1430, X, u); e.objeto(c, (c) => p.persona(c, e, { x, suelo: su - (llegado ? bote(i) : 0), alto: al, quien: q, pose: llegado ? (t > HABLAN ? "arriba" : "saluda") : "corre", cara: llegado ? "contento" : "feliz", mira: -l, giro: llegado ? 0.05 * Math.sin(t * 9 + i) : 0, habla: t > HABLAN, t: t + i })); polvo(c, x, su, 150, p.rango(t, T + 0.2, T + 0.7), { dir: l }); };
    S.slice(0, 2).forEach((s, i) => pinta1(s, i));
    e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 1640 - (t > ENTRAN[0] ? bote(2) * 0.7 : 8 * Math.sin(t * 7)), alto: 1000, quien: TEO, pose: "saluda", ritmo: 1.6, cara: t > HABLAN ? "contento" : "feliz", mira: t > HABLAN ? 0.7 * Math.sin(t * 6) : 0, giro: 0.05 * Math.sin(t * 6), t }));
    mesaRedonda(c, 540, 1440, 560, 120);
    for (const [i, X] of [380, 540, 700].entries()) { const s = Math.max(0, Math.sin(t * 9 + i)) * (t > HABLAN ? 34 : 6); refresco(c, X, 1400 - s, 130, { color: ["#ff9f43", "#ff5c8a", "#63c132"][i], ang: 0.1 * Math.sin(t * 9 + i) }); }
    S.slice(2).forEach((s, i) => pinta1(s, i + 2));
  });
  letrero(c, 250, 640, "HI!", 82, { k: p.rebota(p.rango(t, ENTRAN[1], ENTRAN[1] + 0.25)), ang: -0.1 + 0.05 * Math.sin(t * 8) });
  letrero(c, 830, 630, "HEY!", 82, { k: p.rebota(p.rango(t, ENTRAN[3], ENTRAN[3] + 0.25)), ang: 0.09 + 0.05 * Math.sin(t * 7), fondo: "#ffc93c" });
}
