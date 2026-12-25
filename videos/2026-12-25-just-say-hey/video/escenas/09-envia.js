// «Send this to the person you owe a hey.» Nora pulsa enviar; el «hey» sale volando feliz entre las dos; en la ventana, el robot aplaude.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, NOR, corazones, espacio, gente, hey, letrero, robot, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "send@9", DEBES = f.en("owe"), HEY = f.en("hey");
export function pinta(c, t) {
  const v = t - f.desde, u = 0.5 - 0.5 * Math.cos(v * 2.4), w = Math.sin(t * 6), g = t > HEY - 0.2;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [DEBES, 1], [f.hasta + 0.6, 1.12]])(t) }, () => {
    espacio(c, t, { a: "#4a3f9a", b: "#5a4eb0" }); c.fillStyle = "#6fc06a"; p.ovalo(c, 540, 2420, 1000, 520); c.fill(); robot(c, 540, 1190 + 10 * w, 0.52, t, { boca: "risa", mira: 0.8 * Math.sin(v * 2.4 - 1.57), brazos: [[-60 - 60 * Math.abs(w), 60], [60 + 60 * Math.abs(w), 60]], oro: 0 }); corazones(c, 540, 1500, t, { n: 7, ancho: 420, alto: 300, tam: 56 }); sombra(c, 230, 2004, 160); gente(c, NOR, { x: 230, suelo: 2000 - (g ? 26 * Math.abs(w) : 0), alto: 880, pose: g ? "arriba" : "saluda", cara: "contento", mira: 0.7, giro: 0.03 * w, t }); sombra(c, 850, 2004, 160); gente(c, IRI, { x: 850, suelo: 2000 - (g ? 26 * Math.abs(Math.sin(t * 6 + 1)) : 0), alto: 880, pose: g ? "arriba" : "saluda", cara: "contento", mira: -0.7, giro: -0.03 * w, t }); hey(c, p.mezcla(370, 710, u), 1640 - 60 * Math.sin(u * 3.14), 0.62, t, { alas: 1, mira: Math.sin(v * 2.4) > 0 ? 0.8 : -0.8 }); letrero(c, 540, 870, g ? "hey!" : "you owe one", g ? 170 : 112, { fondo: g ? "#4f8cff" : "#ffd23f", color: g ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, g ? HEY - 0.2 : DEBES - 0.2, (g ? HEY - 0.2 : DEBES - 0.2) + 0.2)), ang: -0.03 });
  });
}
