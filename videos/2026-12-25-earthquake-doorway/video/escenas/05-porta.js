// «With a door in it. That swings. At your face.» La hoja se abre y se cierra, cada vez más; Bruno la mira ir y venir; ¡pam!
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, estallido, gente, marco, sombra, temblor, texto, tiembla } from "../comun.js";
const f = voz.frase(5);
export const empieza = "with@5", OSCILA = f.en("swings"), CARA = f.en("face");
export function pinta(c, t) {
  const n = t > CARA - 0.05, [a, b] = temblor(t, 0.7), [dx, dy] = tiembla(t, CARA, 0.4, 34), k = p.recorrido([[f.desde, 0], [f.desde + 0.4, 0.9], [OSCILA - 0.1, 0.3], [OSCILA + 0.2, 1], [CARA - 0.25, 0.9], [CARA - 0.03, 0.02], [CARA + 0.4, 0.2]])(t);
  p.pantalla(c, { x: 540 + a + dx, y: 1150 + b + dy, zoom: p.recorrido([[f.desde, 1], [OSCILA, 1.06], [CARA, 1.18], [f.hasta + 0.4, 1.1]])(t) }, () => {
    casa(c, t, { lampara: 0 }); sombra(c, 620, 1956, 150); if (!n) gente(c, BRUNO, { x: 620, suelo: 1950, alto: 800, pose: "tiembla", cara: "susto", mira: p.mezcla(0.8, -0.8, k), t }); marco(c, 540, 1910, 1.16, t, { boca: "feliz", cejas: 1, mira: -0.4, abre: k, hueco: "rgba(74,63,122,0)" }); if (n) { const r = gente(c, BRUNO, { x: 690 + 150 * p.rango(t, CARA, CARA + 0.3), suelo: 1980, alto: 840, pose: "cabeza", cara: "dolor", mira: -0.6, giro: 0.12 + 0.05 * Math.sin(t * 9), t }); for (let i = 0; i < 4; i++) { const q = t * 5 + i * 1.57; e.objeto(c, (c) => e.pieza(c, (g) => p.estrella(g, r.cabeza[0] + 190 * Math.cos(q), r.cabeza[1] - 160 + 46 * Math.sin(q), 5, 42, 19, q), "#ffe04a")); } } estallido(c, 660, 1300, 520, p.rango(t, CARA - 0.04, CARA + 0.2), "#ffe04a"); if (n) texto(c, 400, 860, "BONK", 200, { color: "#ff3b4e", contorno: "#fff", k: p.rebota(p.rango(t, CARA - 0.04, CARA + 0.15)), ang: -0.08 });
  });
}
