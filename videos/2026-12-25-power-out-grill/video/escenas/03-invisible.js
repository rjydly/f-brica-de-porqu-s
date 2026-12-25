// «But the smoke isn’t the problem. The problem is the thing you can’t see.» El humo, con cara, levanta las manos; detrás aparece el gas, transparente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { barbacoa, bocadillo, gas, letrero, ojos, sala, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", HUMO = f.en("smoke"), COSA = f.en("thing"), VER = f.en("see");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.en("problem", 2) - 0.2, VER)), w = Math.sin(t * 5), x = 420;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [HUMO, 1], [COSA, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t, { vela: 420 }); if (u > 0) gas(c, 800, 1380, 1.15, t, { op: u, mira: -0.6, brazos: [[-250, -60 + 30 * w], [250, -120 - 30 * w]] }); sombra(c, x, 2000, 200); barbacoa(c, x, 2000, 0.95, t, { mira: 0.6 }); e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, [x + q * 120, 1370, x + q * 230, 1330, x + q * 220, 1210 + 14 * w], 30, "#c9c4d8"); e.bola(c, x + q * 220, 1196 + 14 * w, 26, "#c9c4d8"); } for (const [a, b, r] of [[-90, 70, 90], [90, 80, 86], [0, 150, 70], [-60, -40, 96], [70, -40, 92], [0, 30, 120]]) e.bola(c, x + a + 6 * Math.sin(t * 3 + a), 1340 + b, r, "#c9c4d8"); }); ojos(c, x, 1330, 1.4, t, { boca: "mal", cejas: -0.8, mira: u > 0.4 ? 0.8 : 0 }); if (u < 0.3) bocadillo(c, 560, 900, "not me!", 118, p.rebota(p.rango(t, HUMO, HUMO + 0.2)), { ang: -0.03, lado: -1 }); else letrero(c, 540, 880, "ta-da", 124, { fondo: "#c8ffeb", k: p.rebota(p.rango(t, VER - 0.25, VER - 0.05)), ang: 0.03 });
  });
}
