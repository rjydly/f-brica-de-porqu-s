// «The road ahead is flooded. Never drive through it.» El coche, con cara, derrapa hasta el borde del agua que corre; un patito pasa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, coche, conduce, BRU, lluvia, cielo, corriente, carretera, polvo, letrero, prohibido, flecha } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, RIADA = f.en("flooded"), NUNCA = f.en("never"), CRUZA = f.en("through");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [RIADA, 1.02], [NUNCA, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, 0, 0.75)), x = p.mezcla(190, 345, u), mie = t > RIADA;
    cielo(c, t); carretera(c, 1850); lluvia(c, t); if (u < 1) polvo(c, x - 300, 1840, 190, u, { dir: -1, color: "#dfe6f2" });
    coche(c, x, 1856, 0.92, t, { ang: 0.05 * Math.sin(u * 3.1), gira: -x / 40, boca: mie ? "o" : "raya", cejas: -0.8, mira: 0.9, bota: 5, dentro: conduce(BRU, t) }); corriente(c, 1800, t, { x0: 640, op: 0.96 });
    if (t < NUNCA - 0.1) letrero(c, 540, 870, "road closed... by a river", 80, { fondo: "#ffd23f", k: 1 + 0.03 * Math.sin(t * 9), ang: -0.02 }); prohibido(c, 700, 1330, 210, entra(t, NUNCA - 0.1)); flecha(c, 480, 1330, 330, 0, "#fff", { k: p.llega(p.rango(t, 0.9, 1.3)) });
  });
}
