// «The right side.» El lado derecho, señalado. El izquierdo, tachado de la memoria.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, esquena, sombra, texto, letrero, flecha, SAMIR } from "../comun.js";
const f = voz.frase(10);
export const empieza = "the@10", DRETA = f.en("right");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [FIN + 0.4, 1.22]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#2b2550"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "rgba(255,240,200,0.16)"; p.poligono(c, [[400, -100], [680, -100], [1000, 2160], [80, 2160]]); c.fill(); sombra(c, 540, 2076, 210); gente(c, SAMIR, { x: 540, suelo: 2070, alto: 1040, pose: "quieto", cara: "susto", mira: p.mezcla(-0.9, 0.9, p.suaviza(p.rango(t, f.desde, FIN))), t, manoD: [670, 1830] }); esquena(c, 670, 1830, 1.2, t); flecha(c, 990, 1830 + 5 * w, 200, 3.1416, "#ff3b4e", { ancho: 90, k: entra(t, DRETA - 0.1) }); texto(c, 330, 1840, "LEFT", 74, { color: "rgba(255,255,255,0.5)", contorno: "#1f1b3d" }); letrero(c, 540, 850, "the RIGHT side", 104, { fondo: "#ff3b4e", color: "#fff", k: entra(t, DRETA - 0.1), ang: -0.02 });
  });
}
