// «Count the rows. Stay low. Leave the bag.» Tres fichas: cuenta, abajo, la maleta no.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, seient, maleta, fichas, prohibido, flecha } from "../comun.js";
const f = voz.frase(18);
export const empieza = "count@18", COMPTA = f.en("Count"), BAIX = f.en("low"), BOSSA = f.en("bag");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#38327f", "#332d76"); c.save(); c.translate(0, 230); fichas(c, t, [{ T: COMPTA, dice: "COUNT ROWS", tam: 74, color: "#ff8a1f", icono: (c, t) => { for (let i = 0; i < 3; i++) seient(c, -86 + i * 86, 60 + 6 * Math.sin(t * 5 + i), 0.27); } }, { T: BAIX - 0.15, dice: "STAY LOW", tam: 86, color: "#2fae6b", icono: (c, t) => flecha(c, 0, -90 + 12 * Math.sin(t * 7), 160, 1.571, "#ffd23f", { ancho: 86 }) }, { T: BOSSA - 0.3, dice: "LEAVE BAG", tam: 80, color: "#4c8dff", icono: (c, t) => { maleta(c, 0, 118, 0.6, t); prohibido(c, 0, 0, 104, entra(t, BOSSA - 0.1)); } }]); c.restore();
  });
}
