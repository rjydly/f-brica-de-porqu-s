// «Send this to the friend who would do it. You already know who.» Lola, de puntillas, saca la lengua hacia la farola; la farola se echa atrás todo lo que puede.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, calle, farola, gente, lengua, letrero, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", HARIA = f.en("would"), QUIEN = f.en("who", 2);
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, HARIA - 0.4, f.hasta + 0.3)), w = Math.sin(t * 6), g = t > QUIEN - 0.4;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [HARIA, 1], [f.hasta + 0.6, 1.16]])(t) }, () => {
    calle(c, t); sombra(c, 830, 2004, 150); farola(c, 830, 2000, 1.12, t, { boca: u > 0.2 ? "o" : "raya", cejas: u > 0.2 ? -0.9 : 0, mira: -0.8, ang: 0.1 * u + (u > 0.3 ? 0.008 * Math.sin(t * 30) : 0) }); const X = p.mezcla(270, 430, u); sombra(c, X, 2004, 170); const r = gente(c, LOL, { x: X, suelo: 2000 - 12 * Math.abs(w) * (u < 0.9 ? 1 : 0), alto: 930, pose: "quieto", cara: "contento", mira: 0.8, giro: 0.14 * u, t, manoI: [X - 150, 1720], manoD: [X + 60, 1720] }); if (u > 0.1) lengua(c, r.boca[0] + 8, r.boca[1] + 12, r.boca[0] + 20 + 130 * u, r.boca[1] + 34 + 5 * w, { w: 42, cae: -10 }); letrero(c, 540, 870, g ? "yep, that one" : "don't. do. it.", 112, { fondo: g ? "#ffd23f" : "#ff5c5c", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, g ? QUIEN - 0.4 : HARIA - 0.2, (g ? QUIEN - 0.4 : HARIA - 0.2) + 0.2)), ang: -0.03 });
  });
}
