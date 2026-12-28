// «They have a tool for this. A long pole, with a grabber at the end.» El empleado baja una pinza larga hasta el móvil y lo agarra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, GUARDA, andana, pantalla, pinca, sombra, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "they@9", EINA = f.en("tool"), PAL = f.en("pole"), PINCA = f.en("grabber");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PAL, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.suaviza(p.rango(t, EINA - 0.1, PINCA - 0.1)), g = p.rango(t, PINCA - 0.05, PINCA + 0.25); c.fillStyle = "rgba(190,235,255,0.4)"; p.ovalo(c, 860, 1500, 180 + 12 * w, 84); c.fill(); movil(c, 860, 1500, 0.4, t, { ang: 1.35, dentro: pantalla }); sombra(c, 300, 2016, 190); const X = p.mezcla(470, 760, u), Y = p.mezcla(1230, 1480, u) + 8 * Math.sin(t * 7) * (1 - g); pinca(c, 330, 1790, X, Y, g); gente(c, GUARDA, { x: 270, suelo: 2010, alto: 1000, pose: "quieto", cara: "listo", mira: 0.9, miraY: 0.2, t, manoD: [p.mezcla(420, 470, u), p.mezcla(1560, 1688, u)], manoI: [338, 1784] }); letrero(c, 540, 850, t > PINCA - 0.2 ? "got it" : "a long POLE", t > PINCA - 0.2 ? 150 : 122, { fondo: t > PINCA - 0.2 ? "#8fe05c" : "#ffd23f", k: entra(t, t > PINCA - 0.2 ? PINCA : PAL - 0.25), ang: -0.03 });
  });
}
