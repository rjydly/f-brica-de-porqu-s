// «And the secret is sitting right next to your fries.» Al lado de unas patatas fritas, algo misterioso debajo de un paño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, az, drap, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", SECRET = f.en("secret"), PATATES = f.en("fries");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SECRET, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffe08a", "#ffd76a", 1900, "#c9824a"); const b = 16 * Math.abs(Math.sin(t * 7)); sombra(c, 740, 1996, 230); e.objeto(c, (c) => { for (let i = 0; i < 8; i++) { c.save(); c.translate(590 + i * 42, 1640 - b); c.rotate((i - 3.5) * 0.06 + 0.03 * Math.sin(t * 6 + i)); e.caja(c, -20, -240 - az(i) * 90, 40, 420, 8, "#ffc93f"); c.restore(); } e.pieza(c, (g) => { g.beginPath(); g.moveTo(560, 1600 - b); g.quadraticCurveTo(740, 1690 - b, 920, 1600 - b); g.lineTo(880, 1980); g.lineTo(600, 1980); g.closePath(); }, "#ff4f5c"); }); ojos(c, 740, 1790 - b * 0.5, 1.7, t, { boca: t > SECRET - 0.1 ? "o" : "feliz", mira: -0.9 }); sombra(c, 290, 1996, 200); drap(c, 290, 1980, 1.15, t, { ulls: t > PATATES - 0.2 }); letrero(c, 540, 850, "the secret", 140, { fondo: "#a06bff", color: "#fff", k: entra(t, SECRET - 0.1), ang: -0.03 });
  });
}
