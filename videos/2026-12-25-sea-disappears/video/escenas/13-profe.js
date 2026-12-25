// «So yes. You did need geography.» El profesor, con el globo terráqueo en brazos, llora de alegría; el globo le da una palmadita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { corazones, gente, ojos, rayos, texto } from "../comun.js";
import { PROFE } from "./11-clase.js";
const f = voz.frase(13);
export const empieza = "so@13", SI = f.en("yes"), GEO = f.en("geography");
export function pinta(c, t) {
  const w = Math.sin(t * 6), n = t > SI;
  p.pantalla(c, { x: 540, y: 1170, zoom: p.recorrido([[f.desde, 1.02], [GEO, 1.1], [f.hasta + 0.4, 1.18]])(t) }, () => {
    rayos(c, t, "#3fae7a", "#4cba87", 1200); const r = gente(c, PROFE, { x: 540, suelo: 2200, alto: 1200, pose: "quieto", cara: n ? "feliz" : "triste", mira: 0, giro: 0.06 * w, t, manoI: [400, 1720], manoD: [680, 1720] }), [x, y] = r.cabeza, R = r.radio; c.fillStyle = "#7fd6ff"; for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4 + (q > 0 ? 0.1 : 0)) % 1; p.ovalo(c, x + q * (R * 0.5 + 130 * u), y - 30 * Math.sin(Math.PI * u) + 420 * u * u, 17, 25); c.fill(); } e.objeto(c, (c) => { c.save(); c.translate(540, 1760 + 8 * w); c.rotate(0.08 * w); e.bola(c, 0, 0, 180, "#4cb8ec"); c.save(); p.circulo(c, 0, 0, 172); c.clip(); c.fillStyle = "#6fcf4a"; const d = (t * 90) % 420; for (const k of [-420, 0, 420]) { p.ovalo(c, -110 + d + k, -70, 100, 60, 0.4); c.fill(); p.ovalo(c, 70 + d + k, 80, 80, 66, -0.5); c.fill(); } c.restore(); ojos(c, 0, -10, 1.5, t, { boca: "risa" }); c.restore(); e.bola(c, 368, 1740, 54, "#eeb083"); e.bola(c, 712, 1740, 54, "#eeb083"); }); corazones(c, 540, 1050, t, { n: 6, ancho: 900, alto: 300 });
  });
}
