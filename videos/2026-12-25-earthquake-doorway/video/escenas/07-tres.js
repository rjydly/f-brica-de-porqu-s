// «So do three things. Drop. Cover. Hold on.» Las tres tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, fichas, mesa, rayos, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", TRES = f.en("three"), TODAS = [f.en("drop"), f.en("cover"), f.en("hold")];
export function pinta(c, t) {
  const uno = (pose, cara, alto) => p.persona(c, e, { x: 0, suelo: 122, alto, quien: BRUNO, pose, cara, t });
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#ff8a4c", "#ff9a5f"); if (t < TODAS[0] - 0.08) texto(c, 540, 1200, "3", 640, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde - 0.15, f.desde + 0.15)) }); else fichas(c, t, [{ T: TODAS[0], dice: "DROP", color: "#ff5c6c", icono: () => uno("agachado", "susto", 330) }, { T: TODAS[1], dice: "COVER", color: "#4c8dff", icono: (c, t) => { uno("agachado", "contento", 280); mesa(c, 0, 124, 0.42, t); } }, { T: TODAS[2], dice: "HOLD ON", tam: 74, color: "#3fbf7f", icono: (c, t) => { uno("agachado", "listo", 280); mesa(c, 6 * Math.sin(t * 40), 124, 0.42, t, { cara: 1 }); } }]);
  });
}
