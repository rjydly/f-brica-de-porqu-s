// «Send this to the friend who’s still a flashlight.» Samir, a oscuras, con la luz bajo la barbilla; el móvil le dice «Battery: 2%»; se apaga y quedan los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fondo, gente, letrero, movil, ojos, sombra, telarana } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", TODAVIA = f.en("still"), LUZ = f.en("flashlight");
export function pinta(c, t) {
  const off = t > f.hasta + 0.15, w = Math.sin(t * 5), k = off ? 0 : 1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [LUZ, 1.12], [f.hasta + 0.8, 1.18]])(t) }, () => {
    fondo(c, "#262350", "#2b285a", 1900, "#1c1940"); telarana(c, 60, 700, 330, 0.1, t); telarana(c, 1020, 700, 330, Math.PI * 0.5, t); if (off) { c.fillStyle = "#0e0b2a"; c.fillRect(-900, -900, 2900, 3700); ojos(c, 540, 1230, 2, t, { boca: null, mira: 0.7 * w }); return; } movil(c, 540, 1730, 0.62, t, { cara: "mal", luz: k, col: "#5b6cff" }); const r = gente(c, SAMIR, { x: 540, suelo: 2150, alto: 1080, pose: "quieto", cara: t > TODAVIA ? "triste" : "contento", mira: 0.5 * w, giro: 0.03 * w, t, manoI: [470, 1760], manoD: [610, 1760] }); void r; movil(c, 540, 1730, 0.62, t, { cara: "mal", col: "#5b6cff" }); if (t > LUZ - 0.2) letrero(c, 540, 800, "battery: 2%", 110, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, LUZ - 0.2, LUZ)), ang: 0.03 });
  });
}
