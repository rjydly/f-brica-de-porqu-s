// «And everything was going perfectly until you looked at your hand.» Samir baila con los brazos arriba bajo las estrellas; mira la mano: el vaso sigue ahí y lo saluda. Zoom.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, estallido, gente, noche, sombra, vaso } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", HASTA = f.en("until"), MIRA = f.en("looked"), MANO = f.en("hand");
export function pinta(c, t) {
  const h = p.suaviza(p.rango(t, HASTA - 0.1, MIRA + 0.1)), z = p.suaviza(p.rango(t, MANO - 0.15, MANO + 0.15)), w = Math.sin(t * 8) * (1 - h);
  p.pantalla(c, { x: p.mezcla(540, 640, z), y: p.mezcla(1130, 1190, z), zoom: p.recorrido([[f.desde, 1], [HASTA, 1.06], [MIRA, 1.16], [MANO, 1.5], [f.hasta + 0.5, 1.6]])(t) }, () => {
    noche(c, t); c.fillStyle = "#4b4f72"; c.fillRect(-900, 1800, 2900, 1400); c.fillStyle = "#fff3c4"; p.circulo(c, 130, 900, 90); c.fill(); sombra(c, 480, 1926, 180); const m = [p.mezcla(770 + 30 * w, 740, h), p.mezcla(1220 - 30 * w, 1370, h)], r = gente(c, SAMIR, { x: 480 + 50 * w, suelo: 1920 - 60 * Math.abs(w), alto: 940, pose: "quieto", cara: h > 0.7 ? "susto" : "contento", mira: h > 0.5 ? 1 : 0, giro: 0.12 * w, t, manoD: m, ...(h < 0.3 ? { manoI: [260 + 30 * w, 1150 + 30 * w] } : {}) }); const [X, Y] = r.manoD; vaso(c, X + 6, Y + 46, 0.86, t, { cara: h > 0.7 ? "risa" : "raya", brazo: h > 0.7 ? 1 : 0, mira: -1, ang: 0.1 * Math.sin(t * 9) }); estallido(c, X, Y - 60, 330, p.rango(t, MANO, MANO + 0.18), "#ffe27a");
  });
}
