// «It's right there. The screen is still on. And almost everyone forgets one person.» El móvil brilla entre los raíles; después, una silueta con un interrogante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, movil, viaPla, pantalla, silueta, texto, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", PANTALLA = f.en("screen"), UNA = f.en("one"), PERSONA = f.en("person");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PANTALLA, 1.1], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { viaPla(c, [1010, 1960]); const g = 1 + 0.06 * Math.sin(t * 5); for (const [R, a] of [[560, 0.12], [430, 0.16], [320, 0.22]]) { c.fillStyle = "rgba(160,225,255," + a + ")"; p.circulo(c, 540, 1480, R * g); c.fill(); } movil(c, 540, 1480, 1.25, t, { ang: 0.35 + 0.02 * w, dentro: pantalla }); letrero(c, 540, 850, "right there", 126, { k: entra(t, f.en("there") - 0.15), ang: -0.03 }); return; } fondo(c, "#2f2c5c", "#2a2754", 1990, "#211f45"); const g = 1 + 0.03 * Math.sin(t * 4); c.fillStyle = "rgba(255,226,120,0.16)"; p.circulo(c, 540, 1500, 560 * g); c.fill(); silueta(c, 540 + 8 * w, 2000, 1050 * p.mezcla(0.9, 1, entra(t, f.en("and")))); texto(c, 540 + 8 * w, 1270, "?", 260 * g, { color: "#ffd23f", contorno: "#1f1b3d" }); letrero(c, 540, 850, "1 person", 146, { fondo: "#ffd23f", k: entra(t, UNA - 0.1), ang: 0.03 });
  });
}
