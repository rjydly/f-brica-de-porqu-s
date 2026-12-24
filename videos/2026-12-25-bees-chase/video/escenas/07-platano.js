// «Because when one stings, it leaves a smell. It smells like bananas.» Picotazo en el trasero, bote; del aguijón sube un olor que toma forma de plátano con cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, campo, estallido, gente, ojos, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "because@7", PICA = f.en("stings"), OLOR = f.en("smell"), PLATANO = f.en("bananas");
export function platano(c, x, y, s, t, { boca = "risa", mira = 0, ang = 0 } = {}) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, -120); g.quadraticCurveTo(-120, 190, 200, 80); g.quadraticCurveTo(230, 120, 190, 150); g.quadraticCurveTo(-190, 290, -250, -100); g.closePath(); }, "#ffe04a"); e.caja(c, -262, -170, 74, 76, 14, "#7a5a2a"); ojos(c, -70, 66, 0.72, t, { boca, mira }); c.restore(); }); }
export function pinta(c, t) {
  const s = p.rango(t, PICA, PICA + 0.5), y = 1880 - 300 * Math.sin(Math.PI * s), v = p.rango(t, OLOR - 0.1, PLATANO), k = t > PLATANO - 0.2 ? p.rebota(p.rango(t, PLATANO - 0.2, PLATANO + 0.05)) : 0, w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.12], [PICA, 1.02], [OLOR, 1.06], [f.hasta + 0.4, 1.16]])(t) }, () => {
    campo(c, t); sombra(c, 640, 1886, 170); gente(c, BRUNO, { x: 640, suelo: y, alto: 900, pose: s > 0 && s < 1 ? "salta" : t < PICA ? "quieto" : "quieto", cara: t < PICA ? "duda" : s < 1 ? "grito" : "dolor", mira: t < PICA ? 1 : -1, giro: 0.05 * w, t, ...(s >= 1 ? { manoI: [540, 1640] } : {}) }); const bx = p.mezcla(-80, 420, p.suaviza(p.rango(t, f.desde, PICA))) - 300 * p.rango(t, PICA + 0.1, PICA + 0.6); if (bx > -200) abeja(c, bx, 1600, 1.1, t, { dir: t > PICA + 0.1 ? -1 : -1, boca: t > PICA ? "risa" : "raya" }); if (s > 0) e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[470, y - 292], [560, y - 268], [470, y - 244]], 4), "#4a4a63")); estallido(c, 510, 1590, 330, p.rango(t, PICA, PICA + 0.2), "#fff"); if (v > 0) for (let i = 0; i < 7; i++) { const q = i / 7; if (q > v) continue; c.save(); c.globalAlpha = 0.75 * (1 - 0.6 * k); c.fillStyle = "#ffe98a"; p.circulo(c, p.mezcla(480, 300, q) + 40 * Math.sin(t * 4 + i), p.mezcla(1600, 1010, q), 40 + 34 * q); c.fill(); c.restore(); } if (k > 0) platano(c, 340, 950 + 16 * w, 0.92 * k, t, { ang: 0.1 * w });
  });
}
