// «You were funny. You were handsome. You told the story about the shark.» Teo, en el bar: gracioso, guapo... y cuenta lo del tiburón, que sale en persona detrás de él.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, bar, gente, letrero, mesita, sombra, tiburon } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", GRACIOSO = f.en("funny"), GUAPO = f.en("handsome"), CUENTA = f.en("story"), TIBURON = f.en("shark");
export function pinta(c, t) {
  const w = Math.sin(t * 7), u = p.llega(p.rango(t, TIBURON - 0.4, TIBURON)), s = t > CUENTA - 0.2;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [GUAPO, 1.12], [CUENTA, 1], [TIBURON, 1.04], [f.hasta + 0.4, 1]])(t) }, () => {
    bar(c, t); if (u > 0) tiburon(c, 330 + 14 * w, p.mezcla(2300, 1010, u), 0.95, t, { ang: -0.12 + 0.04 * w }); sombra(c, 290, 1966, 170); gente(c, TEO, { x: 290, suelo: 1960, alto: 820, pose: s ? "arriba" : t > GUAPO - 0.25 ? "jarras" : "saluda", cara: s ? "grito" : t > GUAPO - 0.25 ? "listo" : "feliz", mira: 0.8, giro: 0.05 * w, t }); sombra(c, 860, 1966, 150); gente(c, NORA, { x: 860, suelo: 1960, alto: 800, pose: s ? "piensa" : "boca", cara: s ? "normal" : "contento", mira: -0.8, giro: 0.02 * w, t }); mesita(c, 580, 1700, t, { ancho: 170 }); if (!s) { if (t > GUAPO - 0.2) letrero(c, 540, 850, "handsome", 124, { fondo: "#ff7ab0", color: "#fff", k: p.rebota(p.rango(t, GUAPO - 0.2, GUAPO)), ang: 0.03 }); else if (t > GRACIOSO - 0.2) letrero(c, 540, 850, "funny", 130, { fondo: "#ffd23f", k: p.rebota(p.rango(t, GRACIOSO - 0.2, GRACIOSO)), ang: -0.03 }); }
  });
}
