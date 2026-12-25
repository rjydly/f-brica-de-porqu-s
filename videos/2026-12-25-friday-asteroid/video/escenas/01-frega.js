// «On a Friday the thirteenth, a giant asteroid will pass closer to Earth than your TV satellite. This is real.» Apofis pasa como un cohete; la Tierra y el satélite se agachan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { apofis, espacio, letrero, satelite, tierra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PASA = f.en("pass"), TIERRA = f.en("earth"), REAL = f.en("real");
export function pinta(c, t) {
  const u = p.rango(t, 0, f.en("asteroid") + 0.1), v = p.suaviza(p.rango(t, PASA - 0.1, TIERRA + 0.9)), x = p.mezcla(p.mezcla(300, 430, u), 2700, v), y = p.mezcla(p.mezcla(900, 1010, u), 1240, v), [dx, dy] = tiembla(t, TIERRA, 0.6, 30), ag = p.latido(t, TIERRA + 0.1, 0.6), n = t > TIERRA + 0.6, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[0, 1.12], [PASA, 1], [TIERRA, 1.04], [REAL, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    espacio(c, t); tierra(c, 540, 1720 + 60 * ag + 8 * w, 300 - 20 * ag, t, { ang: 0.1 * Math.sin(t * 2), boca: n ? "raya" : "o", mira: n ? 0.9 : p.rango(x, 100, 1000) * 1.8 - 0.9, cejas: -0.9 }); satelite(c, 860, 1310 + 70 * ag + 6 * w, 0.62, t, { ang: 0.15 * w + 0.5 * ag, boca: "o", mira: n ? 0.8 : -0.8, miraY: -0.4, cejas: -0.8 }); apofis(c, x, y, 190, t, { ang: 0.1 * w, cola: 0.3, mira: 0.8, miraY: 0.5 }); if (t > REAL - 0.25) letrero(c, 540, 890, "REAL", 150, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, REAL - 0.25, REAL - 0.02)), ang: -0.04 });
  });
}
