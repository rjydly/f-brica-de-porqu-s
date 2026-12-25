// «Put your hands around your mouth. Like you’re telling the pole a secret.» Teo hace cuenco con las manos; la farola abre mucho los ojos, intrigada; corazones de cotilleo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEU, bocadillo, calle, farola, letrero, pegado, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "put@7", MANOS = f.en("hands"), FAROLA = f.en("pole"), SECRETO = f.en("secret");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, MANOS - 0.2, MANOS + 0.3)), g = t > SECRETO - 0.2, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [MANOS, 1], [SECRETO, 1.08], [f.hasta + 0.4, 1.16]])(t) }, () => {
    calle(c, t); sombra(c, 780, 2004, 150); farola(c, 780, 2000, 1.12, t, { boca: g ? "o" : "feliz", roja: 0.6, mira: -0.8, cejas: g ? -0.4 : 0.3, ang: g ? -0.05 + 0.015 * w : 0 }); const r = pegado(c, TEU, { x: 440, suelo: 2000, alto: 940, pose: "quieto", cara: "ahogo", mira: 0.8, giro: 0.08, t, manoD: [p.mezcla(620, 660, u), p.mezcla(1700, 1400, u)], manoI: [p.mezcla(300, 610, u), p.mezcla(1700, 1530, u)] }, 700, { w: 50 }); for (let i = 0; i < 5; i++) { const q = (t * 0.9 + i / 5) % 1; c.fillStyle = `rgba(255,190,140,${0.7 * (1 - q)})`; p.circulo(c, p.mezcla(r.boca[0] + 40, 730, q), r.boca[1] + 76 - 24 * Math.sin(q * 3 + i), 18 + 34 * q); c.fill(); } if (g) bocadillo(c, 620, 880, "no way!", 120, p.rebota(p.rango(t, SECRETO - 0.2, SECRETO)), { ang: 0.03, lado: 1 }); else letrero(c, 540, 870, "psst psst", 118, { k: p.rebota(p.rango(t, FAROLA - 0.9, FAROLA - 0.7)), ang: -0.03 });
  });
}
