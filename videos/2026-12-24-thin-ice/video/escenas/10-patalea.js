// «Arms flat on the ice. Now kick, like you’re swimming onto it.» Brazos sobre el hielo; en «kick» las piernas son un motor de lancha y Teo sube resbalando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, TEO, burbuja, corte, gorro, huellas, nieve, pez, rayas, salpica } from "../comun.js";
const f = voz.frase(9);
export const empieza = "arms@9", PATEA = f.en("kick"), SUBE = f.en("swimming");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, SUBE, f.hasta + 0.35)), k = t > PATEA, vib = k ? 7 * Math.sin(t * 60) : 0, ang = p.mezcla(-0.55, -1.32, p.mezcla(p.suaviza(p.rango(t, PATEA, SUBE)) * 0.6, 1, u));
  // el cuerpo gira por el pecho, apoyado en el borde: lo que queda bajo la placa va detrás de ella
  const X = p.mezcla(470, 250, u), Y = p.mezcla(1000, 960, u), m = Math.sin(t * 9);
  const cuerpo = (c) => { c.save(); c.translate(X, Y + vib * 0.4); c.rotate(ang); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 0, suelo: 440, alto: 820, quien: TEO, pose: k ? "corre" : "quieto", ritmo: 2.6, cara: k ? "enfado" : "listo", mira: -0.6, miraY: -0.4, t, manoI: [-190, -20 + 8 * m], manoD: [-120, -150 - 8 * m] }); gorro(c, r); }); c.restore(); };
  p.pantalla(c, { x: p.mezcla(470, 330, u) + vib * 0.5, y: p.mezcla(1010, 970, u), zoom: p.recorrido([[f.desde, 1.12], [PATEA, 1.2], [SUBE, 1.02], [f.hasta + 0.3, 1.06]])(t) }, () => {
    corte(c, t, { hoyo: [330, 900], dentro: (c) => { cuerpo(c); pez(c, 860 - 120 * p.rango(t, PATEA, PATEA + 0.4) * -1, 1560, 0.9, t, { dir: k ? 1 : -1, cara: k ? 1 : 0 }); } });
    huellas(c, 260, HIELO + 18, 6, 6);
    c.save(); c.beginPath(); c.rect(-900, -900, 2900, 900 + HIELO + 8); c.clip(); cuerpo(c); c.restore();
    if (k) for (let i = 0; i < 16; i++) { const v = ((t - PATEA) * 2.4 + i / 16) % 1; burbuja(c, 700 + 420 * v + 30 * Math.sin(i * 3), 1290 + ((i * 0.618) % 1 - 0.5) * 300 * (0.4 + v) - 40 * v, 12 + 30 * ((i * 0.37) % 1)); }
    for (let i = 0; i < 4; i++) salpica(c, 740, HIELO + 30, t, PATEA + i * 0.36, { n: 9, f: 0.72 });
  });
  nieve(c, t); if (u > 0.05 && u < 1) rayas(c, t, { dir: 1, n: 8, y0: 700, y1: 1050 });
}
