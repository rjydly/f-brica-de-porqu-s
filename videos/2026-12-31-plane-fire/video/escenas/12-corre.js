// «And you run. Away from the plane. And you don't stop to film it.» Corren por la pista; uno se para a grabar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, nit, avio, sombra, rayas, letrero, prohibido, BRUNO, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", CORRE = f.en("run"), LLUNY = f.en("Away"), GRAVA = f.en("film");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GRAVA - 0.4, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t); const u = p.rango(t, f.desde - 0.2, FIN); avio(c, 540, 1240 - 30 * u, 0.6 - 0.08 * u, t, { foc: 1, tobogan: 1 }); rayas(c, t, { y0: 1600, y1: 2100, n: 7, dir: -1, color: "rgba(255,255,255,0.22)" }); const n = t > f.en("don't") - 0.1; [[LOLA, 190, 700, 1960], [SAMIR, 900, 740, 1980]].forEach(([Q, x, H, s], i) => { sombra(c, x, s + 6, 120); gente(c, Q, { x: x + 20 * Math.sin(t * 3 + i), suelo: s - 24 * Math.abs(Math.sin(t * 11 + i)), alto: H, pose: "corre", cara: "susto", mira: 0.7, ritmo: 1.2, t: t + i }); }); if (n) { const X = 660; sombra(c, X, 2136, 160); const h = gente(c, BRUNO, { x: X, suelo: 2130, alto: 860, pose: "quieto", cara: "contento", mira: 0.4, miraY: -0.3, t, manoD: [X + 270, 1660] }); c.save(); c.translate(X + 280, 1610); c.rotate(0.1); e.objeto(c, (c) => e.caja(c, -46, -84, 92, 168, 18, "#2b2a45")); if (Math.sin(t * 5) > -0.3) { c.fillStyle = "#ff3b4e"; p.circulo(c, 0, -50, 13); c.fill(); } c.restore(); prohibido(c, X + 280, 1600, 130, entra(t, GRAVA - 0.1)); } sombra(c, 400, 2146, 180); gente(c, JO, { x: n ? 330 : 520, suelo: 2140 - 28 * Math.abs(Math.sin(t * 12)), alto: 940, pose: "corre", cara: n ? "enfado" : "susto", mira: 0.8, ritmo: 1.2, t }); letrero(c, 540, 850, n ? "DON'T film" : t > LLUNY - 0.1 ? "AWAY from it" : "RUN!", n ? 148 : t > LLUNY - 0.1 ? 130 : 230, { fondo: n ? "#fff" : "#ffd23f", k: entra(t, n ? GRAVA - 0.35 : t > LLUNY - 0.1 ? LLUNY - 0.1 : CORRE - 0.1), ang: 0.03 });
  });
}
