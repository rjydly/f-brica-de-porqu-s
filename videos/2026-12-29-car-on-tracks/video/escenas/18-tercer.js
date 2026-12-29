// «Send this to the friend whose car always starts on the third try.» Samir, en un coche viejo que tose, le da palmaditas al volante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, cotxe, letrero, SAMIR } from "../comun.js";
const f = voz.frase(18);
export const empieza = "send@18", AMIC = f.en("friend"), COTXE = f.en("car"), TERCER = f.en("third");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TERCER, 1.06], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#9fdcff", "#94d4fa", 1900, "#6a6782"); const s = 14 * p.latido(t % 0.9, 0.1, 0.3), v = t > TERCER ? 7 * Math.sin(t * 50) : s * Math.sin(t * 60); cotxe(c, 540 + v, 2060 - Math.abs(v) * 0.5, 1.22, { fum: 1, t, col: "#c98a5a", dins: (c) => { c.save(); c.beginPath(); c.rect(-170, -720, 420, 480); c.clip(); gente(c, SAMIR, { x: 110, suelo: 40, alto: 500, pose: "quieto", cara: t > TERCER ? "contento" : "listo", mira: 0.6, t }); c.restore(); } }); for (const [x, y] of [[250, 1880], [760, 1900], [500, 1870]]) { c.fillStyle = "#8a5a34"; p.ovalo(c, x + v, y, 34, 18); c.fill(); } const n = t > TERCER - 0.2; letrero(c, 540, 850, n ? "3rd try..." : "this friend", 140, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? TERCER - 0.1 : AMIC - 0.1), ang: -0.03 });
  });
}
