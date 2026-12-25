// «So. The curtain. The name. Maybe coffee.» Una, dos y tres: Iris acerca el café; el humo le llega a la nariz a Bruno, que abre un ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, PIJAMA, cama, cuarto, gente, letrero, sombra, taza } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", CORTINA = f.en("curtain"), NOMBRE = f.en("name"), CAFE = f.en("coffee");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, f.en("maybe") - 0.1, CAFE)), w = Math.sin(t * 4), d = t > CAFE + 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NOMBRE, 1.02], [CAFE, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    cuarto(c, t, { luz: 1 }); c.fillStyle = "rgba(255,246,190,0.6)"; p.poligono(c, [[900, 700], [1300, 700], [560, 1900], [60, 1900]]); c.fill(); const r = cama(c, PIJAMA, t, { x: 330, s: 0.95, cara: d ? "feliz" : t > NOMBRE ? "contento" : "dormido", mira: 0.9, giro: 0.03 * p.rango(t, CAFE, CAFE + 0.4) + 0.012 * w }); sombra(c, 850, 2010, 170); const q = gente(c, IRIS, { x: 835, suelo: 2005, alto: 880, pose: "senala", cara: "feliz", mira: -0.8, giro: 0.02 * w, t, manoI: [p.mezcla(700, 675, a), p.mezcla(1700, 1700, a)] }); if (a > 0) { taza(c, q.manoI[0] - 20, q.manoI[1] - 50, 1.15 * a, t); c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 18; c.lineCap = "round"; const u = p.rango(t, CAFE - 0.1, CAFE + 0.4); if (u > 0) { c.beginPath(); for (let i = 0; i <= 20 * u; i++) { const z = i / 20; c.lineTo(p.mezcla(q.manoI[0] - 30, r.cabeza[0] + 60, z), p.mezcla(q.manoI[1] - 200, r.cabeza[1] + 30, z) + 24 * Math.sin(z * 12 - t * 8)); } c.stroke(); } } [["curtain", CORTINA, "#ff9ac6"], ["name", NOMBRE, "#ffd23f"], ["coffee", CAFE, "#ff8f5c"]].forEach(([s, T, col], i) => { if (t > T - 0.15) letrero(c, [230, 555, 850][i], 850 + (i % 2) * 20, s, 74, { fondo: col, k: p.rebota(p.rango(t, T - 0.15, T + 0.05)), ang: i % 2 ? 0.03 : -0.03 }); });
  });
}
