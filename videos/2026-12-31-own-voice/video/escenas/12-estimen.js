// «And everybody who loves you has only ever heard that one.» Todos los que la quieren escuchan esa voz, encantados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, arcs, sombra, corazones, letrero, TEO, IRIS, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", ESTIMA = f.en("loves"), AQUESTA = f.en("one");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffb3cf", "#ffa8c6", 2060, "#e0809f"); [[TEO, 150, 800, 0.8], [SAMIR, 335, 760, 0.8], [IRIS, 755, 750, -0.8], [ABUELO, 940, 780, -0.8]].forEach(([Q, x, H, m], i) => { const s = i === 1 || i === 2 ? 1900 : 2100; sombra(c, x, s + 6, 130); gente(c, Q, { x, suelo: s - 8 * Math.abs(Math.sin(t * 3 + i)), alto: H, pose: "quieto", cara: i % 2 ? "contento" : "feliz", mira: m, giro: 0.03 * Math.sin(t * 2.4 + i), t: t + i }); }); sombra(c, 540, 2136, 170); const h = gente(c, JO, { x: 540, suelo: 2130, alto: 780, pose: "quieto", cara: "contento", habla: true, t }); arcs(c, h.cabeza[0] + 150, h.cabeza[1] + 30, t, { col: "#fff", n: 3, pas: 54 }); arcs(c, h.cabeza[0] - 150, h.cabeza[1] + 30, t, { col: "#fff", n: 3, pas: 54, dir: -1 }); corazones(c, 540, 1200, t, { n: 8, ancho: 760, alto: 200 }); letrero(c, 540, 850, "they love THAT one", 94, { fondo: "#fff", k: entra(t, AQUESTA - 0.5), ang: 0.03 });
  });
}
