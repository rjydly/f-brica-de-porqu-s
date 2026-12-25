// «Day four. Everything hurts. Even your hair.» Lola baja una escalera tiesa como un robot, un escalón por segundo; zoom al pelo, que tiene cara de dolor y una tirita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { DEP, cinta, fondo, gente, letrero, ojos, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "day@5", DUELE = f.en("hurts"), PELO = f.en("hair");
export function pinta(c, t) {
  const z = p.suaviza(p.rango(t, f.en("even") - 0.1, PELO)), q = p.rango(t, f.desde, f.en("even")) * 3, n = Math.min(2, Math.floor(q)), u = n + p.suaviza(Math.min(1, (q - n) * 2.5)), x = 320 + u * 110, y = 1540 + u * 110, w = Math.sin(t * 34);
  p.pantalla(c, { x: p.mezcla(540, x, z), y: p.mezcla(1150, y - 640, z), zoom: p.recorrido([[f.desde, 1], [DUELE, 1.03], [PELO, 1.5], [f.hasta + 0.4, 1.6]])(t) }, () => {
    fondo(c, "#ffc9a3", "#ffbf94", 2300, "#e0905f"); e.objeto(c, (c) => { for (let i = 0; i < 9; i++) e.caja(c, -190 + i * 220, 1330 + i * 110 * 1 - 10, 260, 1400, 8, i % 2 ? "#c98a52" : "#d99a60"); }); const r = gente(c, DEP, { x: x + 3 * w, suelo: y, alto: 780, pose: "quieto", cara: "dolor", mira: 0.3, giro: 0.07 * Math.sin(t * 5), t }); cinta(c, r); const [hx, hy] = r.cabeza, R = r.radio; if (z < 0.5) for (const [i, a] of [[0, -0.8], [1, 0.7], [2, 2.4], [3, 3.9]]) { const m = 0.5 + 0.5 * Math.sin(t * 9 + i * 1.7); texto(c, hx + Math.sin(a) * 260, hy + 180 - Math.cos(a) * 280, "ow", 80 * (0.7 + 0.4 * m), { color: "#ff3b4e", contorno: "#fff" }); } if (z > 0.05) { ojos(c, hx, hy - R * 1.18, 0.95 * z, t, { boca: "o", cejas: -1 }); e.objeto(c, (c) => { c.save(); c.translate(hx + R * 0.72, hy - R * 1.02); c.rotate(0.6); c.scale(z, z); e.caja(c, -62, -20, 124, 40, 16, "#ffe6d6"); e.caja(c, -20, -20, 40, 40, 4, "#f5c9b0"); c.restore(); }); } if (z < 0.4) letrero(c, 250, 1850, "DAY 4", 120, { k: p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.2)) * Math.max(0, 1 - z * 8), ang: 0.03 });
  });
}
