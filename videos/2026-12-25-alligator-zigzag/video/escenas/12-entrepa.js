// «Stay back from the edge of the water. And never feed one. It learns that people bring food.» Bruno da un paso atrás; luego, tira un bocadillo; el caimán mira el bocadillo… y a Bruno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, bocadillo, gente, letrero, pantano, prohibido, sombra, tira, tronco, flecha } from "../comun.js";
const f = voz.frase(12);
export const empieza = "stay@12", BORDE = f.en("edge"), COMER = f.en("feed"), GENTE = f.en("people");
export function bocata(c, x, y, s, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, -10); g.quadraticCurveTo(-150, -110, 0, -110); g.quadraticCurveTo(150, -110, 150, -10); g.closePath(); }, "#e8b06a"); e.caja(c, -165, -14, 330, 26, 12, "#7ed06a"); e.caja(c, -150, 8, 300, 26, 8, "#ff8f7a"); e.caja(c, -150, 30, 300, 52, 24, "#e8b06a"); }); c.restore(); }
export function pinta(c, t) {
  const n = t > f.en("and") - 0.12, k = p.suaviza(p.rango(t, f.desde + 0.1, BORDE)), v = p.rango(t, COMER - 0.35, COMER + 0.35), w = Math.sin(t * 4), m = t > GENTE - 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [BORDE, 1], [f.en("and") - 0.12, 1.03], [COMER, 1], [GENTE, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.save(); pantano(c, t, { agua: 1, y: 1720 }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-400, 1780); g.lineTo(430, 1780); g.quadraticCurveTo(520, 1850, 500, 2900); g.lineTo(-400, 2900); g.closePath(); }, "#9ccf6a")); c.restore(); const X = n ? 235 : p.mezcla(400, 235, k); sombra(c, X, 1996, 150); gente(c, BRU, { x: X, suelo: 1990, alto: 800, pose: n ? "quieto" : k < 1 ? "camina" : "jarras", cara: m ? "susto" : n ? "feliz" : "listo", mira: 0.8, giro: 0.03 * w, t, ...(n && v < 0.5 ? { manoD: [370, 1560] } : {}) }); tronco(c, 800, 2010, 0.6, t, { mira: m ? -0.9 : n ? -0.6 : 0.5 * w, cejas: m ? 0.6 : 0 }); if (!n) { flecha(c, 620, 1500, 270, Math.PI, "#8fe05c", { ancho: 90 }); letrero(c, 540, 870, "back up", 124, { fondo: "#8fe05c", k: p.rebota(p.rango(t, BORDE - 0.5, BORDE - 0.3)), ang: -0.03 }); return; } if (v < 1) bocata(c, p.mezcla(400, 1010, v), p.mezcla(1520, 1880, v) - 330 * Math.sin(v * 3.14), 0.62, v * 7); else if (!m) prohibido(c, 860, 1640, 130, p.rebota(p.rango(t, COMER + 0.35, COMER + 0.55))); if (m) bocadillo(c, 640, 1330, "hmm.", 124, p.rebota(p.rango(t, GENTE - 0.15, GENTE + 0.05)), { ang: 0.03, lado: 1 }); letrero(c, 540, 870, m ? "people = food" : "don't feed", 116, { fondo: m ? "#ff5c5c" : "#ffd23f", color: m ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, m ? GENTE - 0.15 : COMER - 0.3, (m ? GENTE - 0.15 : COMER - 0.3) + 0.2)), ang: -0.03 }); void tira;
  });
}
