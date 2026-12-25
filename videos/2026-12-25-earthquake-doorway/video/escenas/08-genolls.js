// «Drop to your knees, before the floor does it for you.» El suelo, con cara de travieso, da un tirón a la alfombra; Bruno ya está agachado y le saca la lengua.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, gente, letrero, ojos, sombra, temblor } from "../comun.js";
const f = voz.frase(8);
export const empieza = "drop@8", RODILLAS = f.en("knees"), SUELO = f.en("floor");
export function pinta(c, t) {
  const [a, b] = temblor(t, 0.8), d = t > RODILLAS - 0.2, z = p.suaviza(p.rango(t, SUELO - 0.4, SUELO)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + a, y: p.mezcla(1150, 1240, z) + b, zoom: p.recorrido([[f.desde, 1.1], [RODILLAS, 1.16], [SUELO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    casa(c, t, { suelo: 1640, lampara: 1 }); e.objeto(c, (c) => { c.save(); c.translate(540 + 30 * Math.sin(t * 11), 1720); e.pieza(c, (g) => p.ovalo(g, 0, 0, 430, 74), "#b48bff"); e.pieza(c, (g) => p.ovalo(g, 0, -4, 320, 50), "#d3bcff"); c.restore(); }); gente(c, BRUNO, { x: 540 + 14 * Math.sin(t * 11), suelo: 1730 - 200 * Math.sin(Math.PI * p.rango(t, f.desde, RODILLAS - 0.2)), alto: 900, pose: d ? "agachado" : "salta", cara: d ? "listo" : "susto", mira: 0, miraY: z > 0.5 ? 0.9 : 0, giro: 0.03 * w, t }); if (z > 0.02) { ojos(c, 540, 1920, 2.4 * z, t, { boca: "risa", cejas: 0.8, miraY: -0.9 }); }
  });
}
