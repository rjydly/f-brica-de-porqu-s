// «Seatbelts. Windows. Children. Out.» Las cuatro a toda velocidad: cada casilla ocupa la pantalla y se encaja en su sitio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PALABRAS, TINTES, hecho, icono, texto } from "../comun.js";
const f = voz.frase(16);
export const empieza = "seatbelts@16", SALEN = [f.en("seatbelts"), f.en("windows"), f.en("children"), f.en("out")];
export function pinta(c, t) {
  const n = SALEN.filter((T) => t >= T - 0.06).length;
  e.fondo(c, { rayos: t * 8 });
  for (let i = 0; i < 4; i++) {
    const T = SALEN[i] - 0.06, u = p.rebota(p.rango(t, T, T + 0.24)); if (u <= 0) continue;
    const sit = p.suaviza(p.rango(t, i < 3 ? SALEN[i + 1] - 0.24 : 99, i < 3 ? SALEN[i + 1] - 0.02 : 100)), fx = 300 + (i % 2) * 480, fy = 780 + Math.floor(i / 2) * 480;
    const x = p.mezcla(540, fx, i === 3 ? p.suaviza(p.rango(t, T + 0.2, T + 0.42)) : sit), y = p.mezcla(1020, fy, i === 3 ? p.suaviza(p.rango(t, T + 0.2, T + 0.42)) : sit), s = p.mezcla(1.65, 1, i === 3 ? p.suaviza(p.rango(t, T + 0.2, T + 0.42)) : sit) * u;
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate((1 - u) * (i % 2 ? 0.5 : -0.5) + 0.03 * Math.sin(t * 7 + i));
    e.objeto(c, (c) => { e.caja(c, -205, -205, 410, 410, 60, TINTES[i]); icono(c, i, 0, -40 + 8 * Math.sin(t * 9 + i), 1.75); texto(c, 0, 146, PALABRAS[i], 66, { color: "#ffffff", contorno: "#1f1b3d" }); }); hecho(c, 170, -170, 50, p.rebota(p.rango(t, T + 0.2, T + 0.42))); c.restore();
  }
}
