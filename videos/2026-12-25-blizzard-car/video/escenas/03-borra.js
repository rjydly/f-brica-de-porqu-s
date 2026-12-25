// «But out here, snow erases everything. The road. The sky. Your own footprints.» Una goma gigante va borrando la carretera, el cielo y las huellas; Samir se queda en un folio en blanco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, gente, goma, nieve, paramo, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", BORRA = f.en("erases"), CARRETERA = f.en("road"), CIELO = f.en("sky"), HUELLAS = f.en("footprints");
export function pinta(c, t) {
  const a = p.rango(t, CARRETERA - 0.2, CARRETERA + 0.5), b = p.rango(t, CIELO - 0.2, CIELO + 0.5), h = p.rango(t, HUELLAS - 0.15, f.hasta), w = Math.sin(t * 7), en = b >= 1 ? 2 : a >= 1 ? 1 : 0, u = [a, b, h][en], P = [[p.mezcla(-100, 1200, u), 1420 + 90 * Math.sin(u * 26)], [p.mezcla(1200, -100, u), 760 + 140 * Math.sin(u * 26)], [p.mezcla(-120, 420, u), 1960 + 40 * Math.sin(u * 26)]][en];
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.12], [BORRA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    paramo(c, t); if (a < 1) { c.save(); c.beginPath(); c.rect(p.mezcla(-900, 1200, a), 600, 3000, 2000); c.clip(); c.fillStyle = "#7d86a3"; p.poligono(c, [[430, 1650], [650, 1650], [1500, 1900], [-400, 1900]]); c.fill(); c.fillStyle = "#fff"; for (let i = 0; i < 3; i++) p.poligono(c, [[530 - i * 6, 1680 + i * 74], [550 + i * 6, 1680 + i * 74], [558 + i * 9, 1720 + i * 80], [522 - i * 9, 1720 + i * 80]]), c.fill(); e.objeto(c, (c) => { e.caja(c, 890, 1390, 26, 300, 6, "#8a5a34"); e.caja(c, 770, 1330, 270, 110, 14, "#3f9e6a"); }); c.restore(); } if (b > 0) { c.fillStyle = "#eef5ff"; c.fillRect(p.mezcla(1700, -900, b), -1200, 4000, 2890); } c.save(); c.globalAlpha = 1 - h; c.fillStyle = "#a9c0de"; for (let i = 0; i < 7; i++) { if (i / 7 < h) continue; p.ovalo(c, -40 + i * 90, 1960 + (i % 2) * 50, 32, 17); c.fill(); } c.restore(); sombra(c, 680, 1986, 180); gente(c, FRIO, { x: 680, suelo: 1980, alto: 940, pose: "tiembla", cara: en === 0 ? "duda" : "susto", mira: Math.max(-1, Math.min(1, (P[0] - 680) / 300)), miraY: en === 1 ? -0.8 : 0, t }); nieve(c, t, { n: 40, viento: 0.9 }); if (t > BORRA - 0.1 && t < f.hasta + 0.1) goma(c, P[0], P[1], 1, 0.4 * Math.sin(t * 26));
  });
}
