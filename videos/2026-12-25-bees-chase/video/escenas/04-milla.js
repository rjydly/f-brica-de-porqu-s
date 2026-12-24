// «And don’t stop. Some bees will chase you for more than a quarter of a mile.» El fondo vuela; el cuentametros sube hasta ¼; las abejas corren con cintas en la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, campo, gente, letrero, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", PERSIGUE = f.en("chase"), CUARTO = f.en("quarter");
export function pinta(c, t) {
  const w = Math.sin(t * 9), n = Math.round(460 * p.rango(t, f.desde, CUARTO + 0.5)), dx = -(t - f.desde) * 1300, k = p.latido(t, CUARTO, 0.3);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1], [PERSIGUE, 1.08], [CUARTO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    campo(c, t, { dx }); rayas(c, t, { dir: -1, n: 11, y0: 800, y1: 1800 }); sombra(c, 740, 1846, 160); for (const d of [0, 0.5]) polvo(c, 640, 1840, 220, (t * 2.8 + d) % 1, { dir: -1 }); gente(c, BRUNO, { x: 740 + 20 * w, suelo: 1840, alto: 860, pose: "corre", ritmo: 1.8, cara: "dolor", mira: 1, t, giro: 0.1 }); [[330, 1130, 1.05, "#ff5c6c"], [160, 1390, 0.95, "#4cc9f0"], [400, 1500, 1.1, "#7dffb0"]].forEach(([x, y, s, col], i) => abeja(c, x + 30 * Math.sin(t * 4 + i * 2), y, s, t, { fase: i * 2, cejas: 1, boca: i === 1 ? "risa" : "raya", mira: 1, extra: (c) => { e.caja(c, 0, -76, 122, 26, 12, col, { grosor: 6 }); } })); letrero(c, 540, 760, `${n} yards`, 130 + 20 * k, { fondo: n > 440 ? "#ff5c6c" : "#1f1b3d", color: "#ffffff", ang: -0.03 + 0.02 * w });
  });
}
