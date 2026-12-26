// «So. A big bowl. Ice. And water. Yes, water. That's already ten minutes.» Entran en el bol: hielo, y agua que saluda; marcador de 10 minutos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, hielo, bol, gota, sombra, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "so@9", BOL = f.en("bowl"), GEL = f.en("ice"), AIGUA = f.en("water"), DEU = f.en("ten");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [BOL, 1], [DEU, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const b = p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.25)), h = p.rango(t, GEL - 0.15, GEL + 0.25), a = p.suaviza(p.rango(t, AIGUA - 0.1, AIGUA + 0.5)), si = t > f.en("yes") - 0.05; fondo(c, "#ffe9a8", "#ffe095", 1960, "#c98a5a"); sombra(c, 540, 2010, 400); if (b > 0) bol(c, 540, 1990 + 300 * (1 - b), 1.05 * b, t, { agua: a, hielos: h >= 1, dentro: a > 0 ? (c) => gota(c, 0, -330 + 200 * (1 - a) + 10 * w, 1.25 * a + 0.01, t, { boca: "risa", cejas: 0.3, brazos: [[-210, -230 + 30 * w], [210, -230 - 30 * w]] }) : null }); if (h > 0 && h < 1) for (let i = 0; i < 5; i++) hielo(c, 260 + i * 140, p.mezcla(900, 1640, h * h) - (i % 2) * 60, 0.62, t, { ang: h * 4 + i, boca: "o" }); if (a > 0) { if (a < 1) { c.fillStyle = "#6ac4f5"; c.fillRect(500, 700, 80, 950); } } letrero(c, 540, 850, t > DEU - 0.2 ? "10 minutes" : si ? "yes. water." : t > AIGUA - 0.1 ? "WATER" : t > GEL - 0.1 ? "ICE" : "big bowl", 134, { fondo: t > DEU - 0.2 ? "#8fe05c" : si ? "#8fdcff" : "#fff", k: entra(t, t > DEU - 0.2 ? DEU - 0.2 : si ? f.en("yes") - 0.05 : t > AIGUA - 0.1 ? AIGUA - 0.1 : t > GEL - 0.1 ? GEL - 0.1 : BOL - 0.2), ang: -0.03 });
  });
}
