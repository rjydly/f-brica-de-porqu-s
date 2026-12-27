// «Now bring the phone closer. Slowly. Keep looking at the star. Closer. Closer. And Greg is gone.» LA PRUEBA: color liso, la estrella a la izquierda y Greg a la derecha, sin moverse de sitio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, movil, PLA, pla, greg, estel, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(5);
export const empieza = "now@5", PROP = f.en("closer"), FORA = f.en("gone");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.0]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pla(c); const u = p.rango(t, f.desde, FORA); greg(c, t); estel(c, 130, 800, 0.95, t, { compte: u }); flecha(c, 130, 1130 + 14 * w, 130, -1.571, "#ff5c5c", { ancho: 54 }); letrero(c, 330, 1240, "look here", 92, { fondo: "#ffd23f", k: entra(t, f.desde - 0.05) }); letrero(c, 330, 1400, "left eye closed", 60, { k: entra(t, f.desde + 0.1) }); const q = 0.38 + 0.4 * p.suaviza(u); movil(c, 330, 1730, q, t, { dentro: (c) => { c.fillStyle = PLA; c.fillRect(-140, -250, 280, 500); texto(c, 0, 0, "closer", 70, { color: "#1f1b3d" }); } });
  });
}
