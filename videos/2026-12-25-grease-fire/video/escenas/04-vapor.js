// «Down there it’s way hotter than boiling. The water turns into steam. All at once. And it wants out.» En el fondo al rojo, las gotas sudan, se ponen coloradas y se hinchan hasta apretarse como globos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, gota, letrero, ojos, rayos } from "../comun.js";
import { corte } from "./03-fons.js";
const f = voz.frase(4);
export const empieza = "down@4", CALOR = f.en("hotter"), VAPOR = f.en("steam"), FUERA = f.en("out");
export function pinta(c, t) {
  const h = p.suaviza(p.rango(t, f.en("turns"), VAPOR + 0.3)) * 1.1 + 0.25 * p.rango(t, f.en("wants"), FUERA), s = h > 0.3 ? 7 * Math.sin(t * 46) : 0, col = h > 0.3 ? "#eef4ff" : t > CALOR ? "#ff8a7a" : "#4cb8ff";
  p.pantalla(c, { x: 540 + s, y: 1260, zoom: p.recorrido([[f.desde, 1.14], [CALOR, 1.2], [VAPOR, 1.08], [f.hasta + 0.4, 1.16]])(t) }, () => {
    rayos(c, t, "#d9503f", "#e35c4a", 1500); corte(c, t, { calor: 1 }); [[270, 0], [540, 1], [810, 2]].forEach(([x, i]) => gota(c, x + 5 * Math.sin(t * 34 + i * 2), 1712 - 150 * h - (i === 1 ? 90 * h : 0), 58, t, { hincha: h, col, boca: h > 0.9 ? "risa" : h > 0.3 ? "mal" : "o", cejas: h > 0.3 ? 0.9 : -0.8 })); if (h < 0.3) { c.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { const q = (t * 1.4 + i / 9) % 1; p.circulo(c, 200 + i * 86, 1760 - 190 * q, 8 + 8 * q); c.fill(); } } estallido(c, 540, 1500, 520, p.rango(t, f.en("once") - 0.1, f.en("once") + 0.15), "#fff"); if (t > VAPOR - 0.15 && t < f.en("wants") - 0.1) letrero(c, 540, 930, "STEAM", 130, { k: p.rebota(p.rango(t, VAPOR - 0.15, VAPOR + 0.05)), ang: 0.03 }); else if (t > FUERA - 0.2) letrero(c, 540, 930, "LET ME OUT", 110, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, FUERA - 0.2, FUERA)), ang: -0.03 });
  });
}
