// «So you step back. Behind the yellow line.» Iris da pasos atrás, hasta detrás de la línea amarilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, andana, sombra, letrero, flecha, IRIS } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", ENRERE = f.en("back"), GROGA = f.en("yellow");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [ENRERE, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.suaviza(p.rango(t, f.desde + 0.15, GROGA)); c.fillStyle = "rgba(255,255,255," + (t > GROGA - 0.2 ? 0.35 + 0.2 * Math.sin(t * 8) : 0) + ")"; c.fillRect(-900, 1710, 2900, 56); sombra(c, 540, p.mezcla(1756, 2126, u), 170); gente(c, IRIS, { x: 540, suelo: p.mezcla(1750, 2120, u), alto: p.mezcla(800, 1020, u), pose: u < 1 ? "camina" : "quieto", cara: u < 1 ? "preocupado" : "listo", mira: 0.3, t, ritmo: 1.3 }); if (u > 0.2) for (const q of [-1, 1]) flecha(c, 540 + q * 380, 1840 + 24 * w, 150, 1.571, "#8fe05c", { ancho: 74, k: entra(t, ENRERE - 0.1 + (q > 0 ? 0.1 : 0)) }); letrero(c, 540, 850, "step BACK", 146, { fondo: "#8fe05c", k: entra(t, ENRERE - 0.2), ang: -0.03 });
  });
}
