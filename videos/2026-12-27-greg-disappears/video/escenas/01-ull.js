// «Close your left eye. I'm going to make this guy disappear.» Dos ojos gigantes: el izquierdo se cierra. Arriba, la estrella y Greg, que saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, pla, greg, estel, ull, letrero, flecha } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ESQ = f.en("left"), AQUEST = f.en("this"), FUIG = f.en("disappear");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ESQ, 1.03], [AQUEST, 1.0], [FIN + 0.4, 1.03]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pla(c); const k = 1 - p.rango(t, ESQ, ESQ + 0.16), n = t > AQUEST - 0.1, pi = 0.5 + 0.5 * Math.sin(t * 9); if (n) { c.fillStyle = "rgba(255,255,255," + (0.35 + 0.3 * pi) + ")"; p.circulo(c, 885, 830, 215 + 14 * pi); c.fill(); } greg(c, t, { cara: t > FUIG ? "susto" : "contento", pose: t > FUIG ? "quieto" : "saluda" }); if (n) flecha(c, 380, 830, 240 + 30 * pi, 0, "#ff5c5c", { ancho: 74, k: entra(t, AQUEST - 0.1) }); else estel(c, 130, 800, 0.9, t); ull(c, 285, 1520 + 8 * w, 200, t, { obre: k, mira: 0.2 * w, lado: -1 }); ull(c, 795, 1520 - 8 * w, 200, t, { mira: n ? 0.3 : 0.4 * w, miraY: n ? -0.8 : 0 }); letrero(c, 285, 1850, "LEFT", 130, { fondo: "#ff5c5c", color: "#fff", k: entra(t, ESQ - 0.15), ang: -0.04 }); letrero(c, 795, 1850, "open", 96, { k: entra(t, ESQ + 0.25), ang: 0.03 });
  });
}
