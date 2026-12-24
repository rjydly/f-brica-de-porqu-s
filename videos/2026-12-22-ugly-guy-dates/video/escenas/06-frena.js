// «actively avoid approaching anyone too attractive.» Nora corre hacia él, frena en seco con chispas y huye; y detrás de ella, todos los demás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, NORA, SAMIR, destello, interiorClub, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "actively@5", FRENA = f.en("approaching"), HUYE = f.en("anyone"), TODOS = f.en("too");
export function pinta(c, t) {
  const x = p.recorrido([[f.en("actively"), -260], [FRENA - 0.12, 250], [FRENA + 0.25, 420], [HUYE, 425]])(t) - 1500 * p.parte(p.rango(t, HUYE, HUYE + 0.75));
  p.pantalla(c, { x: p.recorrido([[f.en("actively"), 420], [FRENA, 540], [f.hasta + 0.3, 610]])(t), y: 980, zoom: p.recorrido([[f.en("actively"), 1.12], [FRENA, 1.02], [f.hasta + 0.3, 1.14]])(t) }, () => {
    interiorClub(c, t, { barra: true, foco: 1, focoX: 800 });
    // Bruno, tan guapo que deslumbra
    for (let i = 0; i < 9; i++) { const a = -Math.PI + (i * Math.PI) / 8 + 0.06 * Math.sin(t * 3 + i), r0 = 270 + 16 * Math.sin(t * 9 + i * 2); c.strokeStyle = "rgba(255,246,184,0.8)"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(800 + Math.cos(a) * r0, 850 + Math.sin(a) * r0); c.lineTo(800 + Math.cos(a) * (r0 + 70), 850 + Math.sin(a) * (r0 + 70)); c.stroke(); }
    sombra(c, 800, 1660, 190); e.objeto(c, (c) => p.persona(c, e, { x: 800, suelo: 1655, alto: 1060, quien: BRUNO, pose: t < HUYE ? "jarras" : t < TODOS + 0.3 ? "saluda" : "quieto", cara: t < HUYE ? "listo" : t < TODOS + 0.3 ? "feliz" : "triste", mira: -1, t }));
    for (let i = 0; i < 3; i++) destello(c, 640 + i * 160, 700 + ((i * 97) % 160), 46 * Math.abs(Math.sin(t * 5 + i * 2)));
    // los que venían detrás dan media vuelta
    for (const [i, [q, d]] of [[SAMIR, 0], [LOLA, 0.12], [IRIS, 0.24]].entries()) { const entra = p.recorrido([[HUYE - 0.2, -500], [TODOS + d, 130 + i * 130], [TODOS + d + 0.18, 150 + i * 130]])(t), va = p.parte(p.rango(t, TODOS + 0.18 + d, TODOS + 0.85 + d)), X = entra - 1200 * va; if (X > -480) { sombra(c, X, 1600 + i * 24, 130); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1598 + i * 24, alto: 800, quien: q, pose: "corre", cara: t < TODOS + d ? "feliz" : "grito", mira: t < TODOS + d + 0.1 ? 1 : -1, t: t + d })); } }
    const m = p.rango(t, FRENA - 0.1, FRENA + 0.1), frenando = t > FRENA - 0.1 && t < HUYE;
    if (x > -480) { sombra(c, x, 1704, 170); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1700, alto: 960, quien: NORA, pose: frenando ? ["corre", "cae", m] : "corre", cara: t < FRENA - 0.1 ? "feliz" : "grito", mira: t < HUYE ? 1 : -1, giro: frenando ? -0.24 * m : 0, t: frenando ? FRENA : t, ritmo: 1.25 })); }
    polvo(c, 460, 1700, 260, p.rango(t, FRENA - 0.1, FRENA + 0.7)); polvo(c, 380, 1700, 300, p.rango(t, HUYE, HUYE + 0.7));
    if (frenando) for (let i = 0; i < 8; i++) { const u = (t * 5 + i / 8) % 1; e.pieza(c, (g) => p.estrella(g, x + 60 + 190 * u, 1690 - 130 * u * ((i % 4) / 3), 4, 26 * (1 - u), 9), "#ffc93c", { grosor: 4 }); }
  });
  if (t < FRENA - 0.1) rayas(c, t, { dir: 1, n: 10 }); else if (t > HUYE) rayas(c, t, { dir: -1, n: 10 });
}
