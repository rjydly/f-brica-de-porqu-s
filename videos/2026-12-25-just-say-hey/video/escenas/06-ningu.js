// «Nobody has answered yet.» El robot, sentado en un asteroide, mira un móvil: 0 mensajes; un grillo espacial canta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { espacio, letrero, movil, ojos, robot, texto, tira } from "../comun.js";
const f = voz.frase(6);
export const empieza = "nobody@6", NADIE = f.en("answered");
export function pinta(c, t) {
  const w = Math.sin(t * 3), s = Math.sin(t * 26) * (Math.sin(t * 4) > 0 ? 1 : 0);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [f.hasta + 0.4, 1.18]])(t) }, () => {
    espacio(c, t, {}); e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.ellipse(540, 2060, 560, 210, 0, 0, 6.283); }, "#8a7ac0"); for (const [x, y, r] of [[260, 1990, 44], [760, 2010, 60]]) e.pieza(c, (h) => p.ovalo(h, x, y, r, r * 0.4), "#6f60a8"); }); robot(c, 380, 1690, 1.0, t, { boca: "mal", cejas: -0.7, mira: 0.8, miraY: 0.3, barba: 0.3, brazos: [[-280, 60], [330, -10 + 6 * w]] }); movil(c, 780, 1600 + 6 * w, 0.62, 0.08, (c) => { texto(c, 0, -120, "0", 230, { color: "#4f8cff" }); texto(c, 0, 90, "messages", 62, { color: "#8a80b0" }); }); e.objeto(c, (c) => { for (const q of [-1, 1]) tira(c, [930 + q * 30, 1890, 930 + q * 70, 1860 + 5 * s, 930 + q * 80, 1925], 10, "#4f9a5c"); e.pieza(c, (h) => p.ovalo(h, 930, 1890, 62, 36, -0.1 + 0.05 * s), "#6fc06a"); }); ojos(c, 960, 1868, 0.34, t, { boca: null }); if (Math.sin(t * 4) > 0) texto(c, 900, 1780, "cri cri", 56, { color: "#fff", contorno: "#1f1b3d", ang: -0.1 }); letrero(c, 540, 870, "no reply", 132, { fondo: "#fff", k: p.rebota(p.rango(t, NADIE - 0.2, NADIE)), ang: -0.03 });
  });
}
