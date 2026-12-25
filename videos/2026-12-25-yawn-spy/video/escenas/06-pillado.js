// «There. The guy with the newspaper. Got him.» El periódico baja solo: detrás, el de la gorra con la boca abierta de par en par; foco, y las letras GOT HIM.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PELOS, boca, bosteza, bus, estallido, gente, letrero, periodico, texto, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "there@6", TIPO = f.en("newspaper"), PILLADO = f.en("got");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, f.desde + 0.45)), d = p.suaviza(p.rango(t, TIPO - 0.1, TIPO + 0.3)), n = t > PILLADO - 0.05, [a, b] = tiembla(t, PILLADO, 0.45, 26), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + a, y: 1170 + b, zoom: p.recorrido([[f.desde, 1.3], [TIPO, 1.1], [PILLADO, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    bus(c, t); if (n) { c.fillStyle = "rgba(20,16,50,0.6)"; c.fillRect(-900, -900, 2900, 3900); c.save(); c.globalAlpha = 0.45; c.fillStyle = "#fff3a8"; p.poligono(c, [[480, 400], [600, 400], [1000, 2300], [100, 2300]]); c.fill(); c.restore(); } const x = n ? 560 : 540, r = gente(c, PELOS, { x, suelo: 2110, alto: 1060, pose: n ? "arriba" : "quieto", cara: n ? "susto" : "dormido", mira: n ? -0.5 : 0, giro: 0.04 * w, t, ...(n ? {} : { manoI: [x - 170, p.mezcla(1560, 1780, d)], manoD: [x + 170, p.mezcla(1560, 1780, d)] }) }); if (!n) { bosteza(c, r, u); periodico(c, x, p.mezcla(1400, 1790, d), 1.05, t, { cierra: 1 }); } else { periodico(c, x + 300 * p.rango(t, PILLADO, PILLADO + 0.6), 1960 + 240 * p.rango(t, PILLADO, PILLADO + 0.6), 0.9, t, { agujeros: 1, cierra: 0 }); gente(c, NORA, { x: 170, suelo: 2330, alto: 960, pose: "senala", cara: "listo", mira: 1, giro: 0.04 * w, t }); letrero(c, 540, 850, "GOT HIM", 170, { fondo: "#ff3b4e", color: "#fff", k: p.mezcla(2, 1, p.rango(t, PILLADO - 0.05, PILLADO + 0.08)), ang: -0.06 }); estallido(c, 560, 1300, 720, p.rango(t, PILLADO - 0.02, PILLADO + 0.2), "#ffe04a"); }
  });
}
