// «Send this to the friend who says good morning at noon.» Lola abre la puerta en pijama, con el pelo aplastado; el sol, arriba del todo, mira su reloj.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, cafe, gente, letrero, ojos, sol, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGO = f.en("friend"), BUENOS = f.en("good"), MEDIODIA = f.en("noon");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde, AMIGO)), w = Math.sin(t * 5), g = t > BUENOS - 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [BUENOS, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    c.fillStyle = "#9edcf5"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7fcf7a"; c.fillRect(-900, 1920, 2900, 900); e.objeto(c, (c) => { e.caja(c, -80, 1000, 760, 960, 14, "#ffb98a"); e.caja(c, 110, 1150, 460, 810, 14, "#5a3a7a"); }); sol(c, 860, 1200, 125, t, { boca: g ? "o" : "risa", mira: -0.8, cejas: g ? 0.7 : 0 }); void tira; sombra(c, 340, 1996, 170); const r = gente(c, { ...LOLA, ropa: "#c8b0ff", franja: "#fff", pantalon: "#c8b0ff" }, { x: 340, suelo: 1990, alto: 880, pose: "quieto", cara: u < 0.9 ? "dormido" : g ? "feliz" : "ahogo", mira: 0.7, giro: 0.05 * w, t, manoD: [510, 1610] }); cafe(c, r.manoD[0] + 24, r.manoD[1] + 40, 0.85, t); e.objeto(c, (c) => { c.save(); c.translate(110, 1150); c.transform(1 - 0.78 * u, 0, 0, 1, 0, 0); e.caja(c, 0, 0, 460, 810, 14, "#ff5c8a"); e.bola(c, 400, 420, 24, "#ffd23f"); c.restore(); }); if (g) bocadillo(c, 480, 880, t > MEDIODIA - 0.2 ? "it's 12:00" : "good morning!", 108, p.rebota(p.rango(t, t > MEDIODIA - 0.2 ? MEDIODIA - 0.2 : BUENOS - 0.15, (t > MEDIODIA - 0.2 ? MEDIODIA - 0.2 : BUENOS - 0.15) + 0.2)), { ang: -0.03, lado: t > MEDIODIA - 0.2 ? 1 : -1 }); void letrero; void ojos;
  });
}
