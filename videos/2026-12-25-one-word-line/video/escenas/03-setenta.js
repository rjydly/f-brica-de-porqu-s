// «In the seventies, a scientist sent people to cut the line at a copy machine.» Papel pintado de ondas, bola de discoteca, la fotocopiadora con cara y una cola con mala uva; Teo, de campana, se cuela.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO70, copiadora, gente, letrero, setenta, sombra, tiembla } from "../comun.js";
const f = voz.frase(3);
export const empieza = "in@3", SETENTA = f.en("seventies"), ENVIA = f.en("sent"), CUELA = f.en("cut"), MAQUINA = f.en("copy");
export const CIENCIA = { ...p.GENTE.iris, ropa: "#f4f6ff", franja: "#cfd6ee", gafas: true };
export function pinta(c, t) {
  const w = Math.sin(t * 6), u = p.suaviza(p.rango(t, ENVIA, CUELA + 0.2)), m = p.suaviza(p.rango(t, SETENTA + 0.3, ENVIA)), k = p.rebota(p.rango(t, SETENTA - 0.1, SETENTA + 0.12)) * (1 - m);
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.12], [SETENTA, 1.02], [CUELA, 1], [MAQUINA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    setenta(c, t); copiadora(c, 850, 1780, 0.92, t, { boca: t > CUELA ? "o" : "feliz", mira: -0.8 }); for (let i = 3; i >= 0; i--) { const x = p.mezcla(-420, 0, m) + 60 + i * 165, q = COLA[(i + 1) % 6], g = t > CUELA; sombra(c, x, 1846, 130); gente(c, q, { x, suelo: 1840, alto: 780, pose: g ? "jarras" : "quieto", cara: g ? "enfado" : "normal", mira: 1, giro: 0.04 * Math.sin(t * 5 + i), t: t + i * 0.4 }); } const X = p.mezcla(-260, 560, u), y = 2010; sombra(c, X, y + 5, 170); if (u > 0) gente(c, TEO70, { x: X, suelo: y, alto: 900, pose: u < 1 ? "camina" : "quieto", cara: "contento", mira: 1, giro: 0.05 * w, t, ...(u < 1 ? {} : { manoD: [720, 1590 + 12 * w] }) }); if (m < 1) { sombra(c, 330 - 700 * m, 1986, 170); gente(c, CIENCIA, { x: 330 - 700 * m, suelo: 1980, alto: 940, pose: "senala", cara: "listo", mira: 1, giro: 0.04 * w, t }); } if (k > 0.02) letrero(c, 540, 800, "1977", 230, { fondo: "#8a4a2c", color: "#ffe27a", k, ang: -0.05 + 0.02 * w });
  });
}
