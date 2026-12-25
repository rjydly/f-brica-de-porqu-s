// «Why do you look amazing in the mirror, and like a potato in photos?» Iris posa ante un espejo que brilla; flash; cae la foto: una patata con moño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bano, espejo, estallido, foto, gente, patata, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ESPEJO = f.en("mirror"), FOTO = f.en("potato");
export function pinta(c, t) {
  const n = t > FOTO - 0.25, k = p.rebota(p.rango(t, FOTO - 0.15, FOTO + 0.1)), w = Math.sin(t * 6), fl = p.latido(t, FOTO - 0.12, 0.25);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[0, 1.1], [ESPEJO, 1], [FOTO, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    bano(c, t); if (!n) { espejo(c, 740, 1290, 1.12, t, { dentro: (c) => p.persona(c, e, { x: 0, suelo: 640, alto: 880, quien: IRIS, pose: Math.sin(t * 3) > 0 ? "saluda" : "jarras", cara: "listo", mira: -0.6, giro: -0.06 * w, t }) }); sombra(c, 260, 2016, 170); gente(c, IRIS, { x: 260, suelo: 2010, alto: 980, pose: Math.sin(t * 3) > 0 ? "saluda" : "jarras", cara: "contento", mira: 1, giro: 0.06 * w, t }); return; }
    foto(c, 580, p.mezcla(400, 1240, Math.min(1, k)), 1.3, 0.05 * w, (c) => patata(c, 0, 20, 0.86, t, { boca: "raya", cejas: -0.4, mira: 0.7 * w })); gente(c, IRIS, { x: 250, suelo: 2190, alto: 900, pose: "cabeza", cara: "grito", mira: 1, miraY: -0.4, giro: 0.04 * w, t }); if (fl > 0) { c.save(); c.globalAlpha = 0.5 * fl; c.fillStyle = "#fff"; c.fillRect(-900, -900, 2900, 3700); c.restore(); }
  });
}
