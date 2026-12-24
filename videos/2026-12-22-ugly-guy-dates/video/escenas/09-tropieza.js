// «That is where your average friend wins.» Teo entra corriendo, tropieza con un taburete, vuela, patina de barriga y se levanta con los brazos en alto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, SAMIR, TEO, baila, confeti, interiorClub, polvo, rayas, sombra, taburete } from "../comun.js";
const f = voz.frase(8);
export const empieza = "that@8", TROPIEZA = f.en("where"), CAE = f.en("your") + 0.12, ARRIBA = f.en("wins");
export function pinta(c, t) {
  const x = p.recorrido([[f.desde, -160], [TROPIEZA, 250], [CAE, 560], [ARRIBA - 0.15, 620], [f.hasta + 0.3, 540]])(t);
  p.pantalla(c, { x: p.recorrido([[f.desde, 440], [CAE, 540], [f.hasta + 0.3, 540]])(t), y: p.recorrido([[f.desde, 960], [CAE + 0.2, 1010], [ARRIBA, 960]])(t), zoom: p.recorrido([[f.desde, 1.05], [CAE + 0.2, 1.16], [ARRIBA + 0.1, 1.02]])(t) }, () => {
    interiorClub(c, t, { foco: p.rango(t, ARRIBA - 0.1, ARRIBA) });
    const fiesta = t > ARRIBA;
    [[80, NORA], [260, SAMIR], [840, LOLA], [1010, IRIS]].forEach(([X, q], i) => e.objeto(c, (c) => baila(c, t, { x: X, suelo: 1530, alto: 560, quien: q, fase: i, fuerza: fiesta ? 1.4 : 0.25, pose: fiesta ? "arriba" : "quieto", cara: fiesta ? "contento" : t > TROPIEZA ? "susto" : "normal", mira: X < 540 ? 1 : -1 })));
    const cae = p.rango(t, TROPIEZA, TROPIEZA + 0.5); taburete(c, 330 - 190 * cae, 1690 - 220 * Math.sin(Math.PI * cae), 330, { ang: -1.6 * p.llega(cae) });
    const vuela = p.rango(t, TROPIEZA, CAE), patina = p.rango(t, CAE, ARRIBA - 0.15), sube = p.rebota(p.rango(t, ARRIBA - 0.15, ARRIBA + 0.12)), giro = t < TROPIEZA ? 0 : 1.45 * p.suaviza(vuela) * (1 - sube), y = 1690 - 330 * Math.sin(Math.PI * vuela) - (t >= CAE ? 150 * (1 - sube) : 150 * vuela) - 120 * p.latido(t, ARRIBA + 0.14, 0.3);
    sombra(c, x + 60, 1700, 190);
    e.objeto(c, (c) => p.persona(c, e, { x: x - 430 * Math.sin(giro), suelo: y, alto: 960, quien: TEO, pose: t < TROPIEZA ? "corre" : t < ARRIBA - 0.15 ? "cae" : "arriba", cara: t < TROPIEZA ? "feliz" : t < CAE + 0.1 ? "grito" : "contento", mira: 1, giro, t }));
    if (patina > 0) polvo(c, x - 200, 1700, 230, p.rango(t, CAE, CAE + 0.7), { dir: -1 });
    confeti(c, 540, 1300, t, ARRIBA, { n: 60, fuerza: 1150 });
  });
  if (t < TROPIEZA) rayas(c, t, { n: 9 });
}
