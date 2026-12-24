// «And that was a giant face on a T-shirt. Yours is ketchup.» Cara a cara: la carota enorme mira hacia abajo a la mancha, que se encoge hasta ser una gotita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { carota, estallido, mancha, rayos, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", CARA = f.en("face"), TUYA = f.en("yours"), KETCHUP = f.en("ketchup");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.desde - 0.3, f.desde + 0.02)), m = p.suaviza(p.rango(t, TUYA - 0.2, TUYA + 0.1)), s = p.mezcla(1.5, 0.55, p.suaviza(p.rango(t, KETCHUP - 0.1, f.hasta + 0.1))), w = Math.sin(t * 7), z = p.rango(t, KETCHUP, f.hasta + 0.4);
  p.pantalla(c, { x: p.mezcla(540, 700, z), y: p.mezcla(1130, 1400, z), zoom: p.recorrido([[f.desde, 1.1], [CARA, 1], [KETCHUP, 1.04], [f.hasta + 0.4, 1.3]])(t) }, () => {
    rayos(c, t, "#8a5fd0", "#966cda"); e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(540, 330, m), 1250); c.rotate(0.03 * w); c.scale(k * 1.7, k * 1.7); e.pieza(c, (g) => p.poligonoRedondo(g, [[-150, -230], [150, -230], [310, -90], [230, 30], [180, -20], [180, 270], [-180, 270], [-180, -20], [-230, 30], [-310, -90]], 24), "#fff"); c.restore(); }); if (k > 0) carota(c, p.mezcla(540, 330, m), 1290, 1.75 * k, t, { boca: t > KETCHUP ? "risa" : "feliz", mira: 0.9 * m }); if (m > 0) mancha(c, p.mezcla(1400, 850, m), 1660, s, t, { boca: t > KETCHUP ? "o" : "raya", cejas: t > KETCHUP ? -0.9 : 0.6, mira: -1, miraY: -0.8 }); if (t > KETCHUP - 0.05) for (let i = 0; i < 6; i++) { const q = (t * 1.4 + i / 6) % 1; c.fillStyle = "#e0342f"; c.globalAlpha = 1 - q; p.circulo(c, 850 + 190 * q * Math.cos(i * 1.047), 1660 + 190 * q * Math.sin(i * 1.047), 13); c.fill(); c.globalAlpha = 1; }
  });
}
