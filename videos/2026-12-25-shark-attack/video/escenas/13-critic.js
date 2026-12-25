// «And most of the time it’s one bite, and he leaves. He tried you. He didn’t like it. Don’t take it personally.» El tiburón, crítico con libreta: prueba, pone cara, una estrella; Iris, ofendida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, gente, mar, mascara, ojos, texto, tibu, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", MORDISCO = f.en("bite"), VA = f.en("leaves"), GUSTO = f.en("like"), PERSONAL = f.en("personally");
export function pinta(c, t) {
  const m = p.latido(t, MORDISCO, 0.18), v = p.suaviza(p.rango(t, f.en("don't") - 0.1, f.hasta + 0.4)), asco = t > f.en("didn't") - 0.1, w = Math.sin(t * 5), k = p.rebota(p.rango(t, GUSTO - 0.2, GUSTO + 0.05)), fuera = v > 0.02;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [MORDISCO, 1.08], [VA, 1], [GUSTO, 1.04], [f.hasta + 0.4, 1.08]])(t) }, () => {
    mar(c, t); const x = fuera ? p.mezcla(260, -420, v) : 260 + 60 * m; tibu(c, x, 1560 + 12 * w, 0.8, t, { mira: fuera ? -1 : 1, abre: fuera ? 0 : t < MORDISCO ? 0.7 * p.rango(t, f.desde, MORDISCO - 0.1) : t < MORDISCO + 0.9 ? 0.3 * Math.abs(Math.sin(t * 11)) : 0, cejas: asco ? -0.9 : 0.3, cierra: asco && !fuera && Math.sin(t * 5) > 0 ? 1 : 0, cara: asco ? "mal" : "feliz" }); const ofe = t > GUSTO - 0.1, r = gente(c, IRIS, { x: 860, suelo: 1980 + 10 * Math.sin(t * 3), alto: 780, pose: ofe ? "jarras" : m > 0.1 || t < MORDISCO ? "cubierto" : "piensa", cara: ofe ? "enfado" : t < MORDISCO + 0.3 ? "susto" : "duda", mira: -0.8, giro: 0.04 * w, t }); mascara(c, r); burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 260 }); if (k > 0.02) { c.save(); c.translate(460, 1030); c.rotate(-0.04 + 0.02 * w); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -330, -110, 660, 210, 40, "#fff")); for (let i = 0; i < 5; i++) { e.objeto(c, (c) => e.pieza(c, (g) => p.estrella(g, -232 + i * 116, -30, 5, 50, 23, 0), i ? "#d8dce8" : "#ffc53d")); } texto(c, 0, 56, "too bony", 66, { color: "#1f1b3d" }); c.restore(); } void PERSONAL;
  });
}
