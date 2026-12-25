// «Don’t turn around. Turning around is for amateurs.» Nora empieza a girarse: ¡no!; en un redoble, gabardina, sombrero y lupa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bus, estallido, gente, prohibido, rayos, sombra, texto, tiembla, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "don't@3", GIRA = f.en("turn"), NO2 = f.en("turning"), NOVATOS = f.en("amateurs");
export function pinta(c, t) {
  const n = t > NOVATOS - 0.4, w = Math.sin(t * 6), [a, b] = tiembla(t, GIRA + 0.1, 0.4, 20);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: n ? p.recorrido([[NOVATOS - 0.4, 1.16], [NOVATOS, 1], [f.hasta + 0.4, 1.08]])(t) : p.recorrido([[f.desde, 1.1], [NO2, 1]])(t) }, () => {
    if (!n) { bus(c, t); const r = gente(c, NORA, { x: 540, suelo: 2090, alto: 1040, pose: "quieto", cara: "duda", mira: p.mezcla(0.6, -1, p.rango(t, f.desde, GIRA)), giro: 0.05 * w, t }); void r; prohibido(c, 540, 1620, 250, p.rebota(p.rango(t, GIRA, GIRA + 0.15))); return; }
    rayos(c, t, "#5a3f8c", "#654a9a", 1200); sombra(c, 540, 2086, 220); const r = gente(c, { ...NORA, ropa: "#c9a26a", franja: "#a8824c", pantalon: "#c9a26a" }, { x: 540, suelo: 2080, alto: 1080, pose: "quieto", cara: "listo", mira: 0.7 * w, giro: 0.04 * w, t, manoD: [770, 1430 + 14 * w] }), [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, x, y - R * 0.62, R * 1.42, R * 0.24, 0.03 * w), "#a8824c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - R * 0.86, y - R * 0.66); g.quadraticCurveTo(x - R * 0.8, y - R * 1.5, x - R * 0.2, y - R * 1.4); g.quadraticCurveTo(x, y - R * 1.3, x + R * 0.2, y - R * 1.4); g.quadraticCurveTo(x + R * 0.8, y - R * 1.5, x + R * 0.86, y - R * 0.66); g.closePath(); }, "#c9a26a"); e.caja(c, x - R * 0.86, y - R * 0.84, R * 1.72, R * 0.22, 8, "#5a3a22"); const [X, Y] = r.manoD; tira(c, [X, Y + 60, X + 20, Y - 90], 34, "#8a5a34"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 44; p.circulo(c, X + 40, Y - 210, 110); c.stroke(); c.fillStyle = "rgba(190,230,255,0.75)"; c.fill(); c.strokeStyle = "#ffd23c"; c.lineWidth = 24; c.stroke(); }); estallido(c, 540, 1300, 760, p.rango(t, NOVATOS - 0.4, NOVATOS - 0.18), "#fff"); if (t > NOVATOS + 0.02) texto(c, 540, 1960, "PRO", 230, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NOVATOS + 0.02, NOVATOS + 0.2)), ang: -0.06 });
  });
}
