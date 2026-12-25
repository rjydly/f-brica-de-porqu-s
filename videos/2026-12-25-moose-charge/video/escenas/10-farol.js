// «Most of the time, it’s a bluff. He runs, he stops, he looks at you. And you’re ten years older.» El alce galopa, frena a un palmo, la mira; Iris, de golpe, con el pelo blanco y bastón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, alce, copos, estallido, gente, letrero, nevado, polvo, sombra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "most@10", FAROL = f.en("bluff"), CORRE = f.en("runs"), PARA = f.en("stops"), MIRA = f.en("looks"), VIEJA = f.en("older");
export function pinta(c, t) {
  const go = t > CORRE - 0.3 && t < PARA, u = p.rango(t, CORRE - 0.3, PARA), x = p.mezcla(-120, 300, u * u) + (t > PARA ? 0 : 0), v = t > f.en("ten") - 0.05, w = Math.sin(t * 6), k = p.rebota(p.rango(t, f.en("ten") - 0.05, f.en("ten") + 0.15));
  p.pantalla(c, { x: p.recorrido([[MIRA - 0.2, 540], [MIRA + 0.1, 650], [f.en("ten"), 600]])(t), y: 1180, zoom: p.recorrido([[f.desde, 1.04], [CORRE, 1], [PARA, 1.08], [MIRA + 0.1, 1.28], [f.en("ten"), 1.12], [f.hasta + 0.4, 1.2]])(t) }, () => {
    nevado(c, t); sombra(c, x, 2046, 300); alce(c, x, 2040, 0.86, t, { corre: go, baja: go ? 0.4 : 0.1, vapor: 1, cara: t > MIRA ? "duda" : "enfado", giraY: 0.4 }); if (go) polvo(c, x - 260, 2030, 240, (t * 2.4) % 1, { dir: -1, color: "#fff" }); if (t > PARA) polvo(c, x + 260, 2030, 340, p.rango(t, PARA, PARA + 0.5), { color: "#fff" }); sombra(c, 880, 2046, 150); const r = gente(c, v ? { ...IRIS, colorPelo: "#eceaf4", gafas: true } : IRIS, { x: 880, suelo: 2040, alto: v ? 740 : 820, pose: v ? "quieto" : t > CORRE - 0.3 ? "cabeza" : "quieto", cara: v ? "ahogo" : t > CORRE - 0.3 ? "grito" : "preocupado", mira: -0.9, giro: v ? -0.08 : 0.02 * Math.sin(t * 34), t, ...(v ? { manoI: [770, 1810] } : {}) }); if (v) { const [a, b] = r.manoI; tira(c, [a, b - 10, a, 2040], 24, "#a8703c"); tira(c, [a - 4, b - 14, a - 40, b - 60, a - 70, b - 10], 24, "#a8703c"); } copos(c, t, 24, 50); estallido(c, 880, 1500, 420, p.rango(t, f.en("ten") - 0.05, f.en("ten") + 0.15), "#fff"); if (v) letrero(c, 640, 860, "+10 years", 110, { fondo: "#ffe04a", k, ang: -0.04 }); else if (t > FAROL - 0.15 && t < CORRE - 0.1) letrero(c, 540, 860, "bluff!", 150, { k: p.rebota(p.rango(t, FAROL - 0.15, FAROL + 0.05)), ang: 0.04 });
  });
}
