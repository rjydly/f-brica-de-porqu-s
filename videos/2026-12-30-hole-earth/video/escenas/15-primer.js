// «Send this to the friend who would jump first, and ask later.» Teo ya está en el aire; Iris todavía lee el cartel.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, jardi, forat, sombra, texto, letrero, TEO, IRIS } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", AMIC = f.en("friend"), SALTA = f.en("jump"), PREG = f.en("later");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    jardi(c, t); forat(c, 700, 2010, 280); sombra(c, 200, 2040, 150); gente(c, IRIS, { x: 200, suelo: 2030, alto: 860, pose: "quieto", cara: t > SALTA ? "susto" : "duda", mira: t > SALTA ? 0.9 : 0.5, t, manoD: [330, 1740], manoI: [120, 1740] }); e.objeto(c, (c) => e.caja(c, 130, 1640, 210, 150, 12, "#fff")); texto(c, 235, 1690, "READ", 56); texto(c, 235, 1746, "FIRST", 56); const u = p.rango(t, SALTA - 0.2, PREG + 0.3); c.save(); if (u > 0.6) { c.beginPath(); c.rect(-900, -900, 2900, 2920); c.clip(); } gente(c, TEO, { x: p.mezcla(560, 700, Math.min(1, u * 2)), suelo: 1990 - (u > 0 ? 200 * Math.sin(Math.min(1, u * 1.25) * 3.14) : 12 * Math.abs(Math.sin(t * 7))) + 2400 * Math.max(0, u - 0.7), alto: 820, pose: "arriba", cara: "contento", giro: 0.1 * Math.sin(u * 6), t }); c.restore(); if (t > PREG - 0.3) bocadillo(c, 640, 1130, "how deep?", 78, entra(t, PREG - 0.25), { lado: 1 }); letrero(c, 540, 850, "THIS friend", 134, { fondo: "#ffd23f", k: entra(t, AMIC - 0.1), ang: -0.03 });
  });
}
