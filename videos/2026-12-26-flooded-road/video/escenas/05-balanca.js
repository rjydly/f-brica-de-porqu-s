// «Your car weighs three and a half. So the car loses.» Una balanza: el coche sale por los aires; el cubo de agua baja, satisfecho.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, coche, rio, sombra, estallido, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "your@5", PESO = f.en("three"), PIERDE = f.en("loses");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [PESO, 1.02], [PIERDE - 0.1, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rebota(p.rango(t, PIERDE - 0.35, PIERDE + 0.1)), a = p.mezcla(-0.16 + 0.02 * w, 0.3, t > PIERDE - 0.35 ? u : 0), X = Math.cos(a) * 330, Y = Math.sin(a) * 330;
    rayos(c, t, "#ffe08a", "#ffd76a", 1500); c.fillStyle = "#e8a04c"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 540, 1975, 260); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[540, 1560], [680, 1970], [400, 1970]], 20), "#7a5cff")); c.save(); c.translate(540, 1570); c.rotate(a); e.objeto(c, (c) => { e.caja(c, -430, -24, 860, 48, 24, "#a88cff"); }); coche(c, -290, -20, 0.62, t, { boca: t > PIERDE - 0.2 ? "o" : "feliz", cejas: t > PIERDE - 0.2 ? -0.9 : 0.4, mira: 0.8, gira: t * 4 }); rio(c, 300, -20, 0.62, t, { boca: "risa", cejas: 0.8, mira: -0.8, brazos: [[-330, -60 + 30 * w], [320, -330 + 20 * w]] }); c.restore();
    void X; void Y; if (t > PIERDE - 0.35) estallido(c, 250, 1230, 420, p.rango(t, PIERDE - 0.1, PIERDE + 0.25), "#fff"); letrero(c, 270, 930, "3,400 lb", 84, { fondo: "#ff5c5c", color: "#fff", k: entra(t, PESO - 0.1), ang: -0.04 }); letrero(c, 800, 1060, "4,800 lb", 92, { fondo: "#8fdcff", k: entra(t, f.en("so") - 0.1), ang: 0.04 });
  });
}
