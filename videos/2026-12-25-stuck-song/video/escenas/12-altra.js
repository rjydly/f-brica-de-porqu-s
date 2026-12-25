// «Or cover it with another song. Careful. That’s how you got here.» Una nota azul, enorme, aplasta a la rosa... y saca la maleta: se queda a vivir en la cabeza de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, estallido, fondo, gente, letrero, nota, sombra, tiembla, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "or@12", OTRA = f.en("another"), CUIDADO = f.en("careful"), AQUI = f.en("here");
export function pinta(c, t) {
  const u = p.rango(t, OTRA - 0.3, OTRA + 0.05), n = u >= 1, [dx, dy] = tiembla(t, OTRA + 0.05, 0.4, 28), w = Math.sin(t * 5), k = p.rebota(p.rango(t, f.en("that's") - 0.1, f.en("that's") + 0.15)), v = t > CUIDADO - 0.1;
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.03], [OTRA, 1], [CUIDADO, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#b9e8a8", "#aee09c", 1960, "#6fb86a"); sombra(c, 540, 2106, 240); const r = gente(c, TEO, { x: 540, suelo: 2100, alto: 860, pose: v ? "cabeza" : "quieto", cara: v ? "dolor" : n ? "feliz" : "preocupado", miraY: -0.8, giro: 0.04 * w, t }), y = r.cabeza[1] - r.radio * 0.98; nota(c, r.cabeza[0], y - (n ? 30 : 74), 0.66, t, { plancha: n ? 0.36 : 1, boca: n ? "o" : "risa", cejas: n ? -0.9 : 0.5, miraY: u > 0 ? -0.9 : 0 }); if (u > 0) nota(c, r.cabeza[0], p.mezcla(760, y - 150 - (v ? 16 * Math.abs(w) : 0), u * u), 0.92, t, { col: "#3f8fff", boca: "risa", cejas: v ? 0.9 : 0, mira: 0.5 * w, brazos: [[-180, 40], [190, k > 0.5 ? 60 : -60]] }); if (k > 0.03) { const X = r.cabeza[0] + 210, Y = y - 60; e.objeto(c, (c) => { c.save(); c.translate(X, Y); c.scale(k, k); tira(c, [-30, -50, 0, -86, 30, -50], 14, "#8a5a34"); e.caja(c, -90, -50, 180, 130, 18, "#ff9a3d"); e.caja(c, -60, -50, 20, 130, 4, "#8a5a34"); e.caja(c, 40, -50, 20, 130, 4, "#8a5a34"); c.restore(); }); } estallido(c, r.cabeza[0], y - 30, 420, p.rango(t, OTRA + 0.02, OTRA + 0.27), "#fff"); if (t > AQUI - 0.2) letrero(c, 540, 1800, "I live here now", 100, { fondo: "#3f8fff", color: "#fff", k: p.rebota(p.rango(t, AQUI - 0.2, AQUI)), ang: -0.03 });
  });
}
