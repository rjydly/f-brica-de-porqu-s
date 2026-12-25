// «Now, be easy to spot. Tie something red to the antenna. Yes, the underwear counts.» Los calzoncillos rojos con corazones se despliegan en la antena; un helicóptero los ve desde lejos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, coche, estallido, gente, letrero, nieve, paramo, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "now@11", VISTO = f.en("spot"), ROJO = f.en("red"), ROPA = f.en("underwear");
export function pinta(c, t) {
  const k = t > ROJO - 0.1 ? p.rebota(p.rango(t, ROJO - 0.1, ROJO + 0.2)) : 0, w = Math.sin(t * 7), z = p.suaviza(p.rango(t, ROPA - 0.3, ROPA + 0.1)), hx = p.mezcla(-300, 860, p.suaviza(p.rango(t, ROPA, f.hasta + 0.3)));
  p.pantalla(c, { x: p.mezcla(540, 460, z), y: p.mezcla(1160, 1130, z), zoom: p.recorrido([[f.desde, 1.12], [ROJO, 1], [ROPA, 1.1], [f.hasta + 0.4, 1.16]])(t) }, () => {
    paramo(c, t); coche(c, 500, 1890, 1.0, t, { nieva: 0.6, trapo: k, cara: 1, boca: k > 0 ? "o" : "feliz", mira: k > 0 ? -1 : 0 }); if (k > 0) { sombra(c, 900, 2016, 160); gente(c, { ...FRIO, pantalon: "#eeb083" }, { x: 900, suelo: 2010, alto: 820, pose: "senala", cara: t > ROPA ? "listo" : "contento", mira: -1, miraY: -0.5, giro: 0.04 * w, t }); } else gente(c, FRIO, { x: 900, suelo: 2010, alto: 820, pose: "piensa", cara: "duda", mira: -1, t }); const pasa = p.rango(t, f.desde + 0.1, ROJO - 0.2); if (t > ROPA || pasa < 1) e.objeto(c, (c) => { c.save(); c.translate(t > ROPA ? hx : p.mezcla(-300, 1500, pasa), 800 + 16 * w); c.scale(0.7, 0.7); e.caja(c, 90, -40, 250, 44, 20, "#4c8dff"); e.pieza(c, (g) => p.ovalo(g, 0, 0, 150, 100), "#4c8dff"); e.pieza(c, (g) => p.ovalo(g, -70, -10, 66, 60), "#dff4ff"); e.caja(c, -10, -140, 20, 60, 6, "#6f7690"); const L = 230 * Math.abs(Math.cos(t * 30)) + 30; e.caja(c, -L, -154, L * 2, 22, 10, "#6f7690"); c.restore(); }); nieve(c, t, { n: 40, viento: 0.8 }); if (k > 0) estallido(c, 380, 1130, 420, p.rango(t, ROJO - 0.1, ROJO + 0.12), "#fff");
  });
}
