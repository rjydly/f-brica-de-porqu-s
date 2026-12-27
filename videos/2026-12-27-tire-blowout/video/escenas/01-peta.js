// «Your tire just exploded. Never hit the brakes.» La rueda de delante revienta y el coche salta; un zapato enorme baja hacia el freno y sale la prohibición.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, pierna, LOL, coixo, trossos, via, humo2, sombra, tiembla, estallido, letrero, prohibido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PETA = f.en("exploded"), NUNCA = f.en("never"), FRENO = f.en("brakes");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [PETA, 1.0], [NUNCA, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const k = p.rango(t, 0.05, 0.9), z = tiembla(t, 0.05, 0.7, 30), b = p.latido(t, 0.18, 0.25), n = t > NUNCA - 0.15, u = p.llega(p.rango(t, NUNCA - 0.15, NUNCA + 0.2)); c.save(); c.translate(z[0], z[1]); via(c, t, 1); sombra(c, 430, 2016, 420); coixo(c, 430 + 10 * Math.sin(t * 17), 2010 - 90 * b, 1.12, t, { gira: t * 14, ang: 0.035 - 0.09 * b, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 470, pose: "quieto", cara: "grito", mira: 0.4, t }) }); estallido(c, 680, 1950, 420, k, "#ffd23f"); trossos(c, 680, 1930, k); humo2(c, 680, 1930, t); if (n) { pierna(c, 860, 1500 - 900 * (1 - u) + 14 * Math.sin(t * 20), 0.62, t, { boca: "risa", cejas: 0.7, mira: -0.4 }); prohibido(c, 860, 1330, 200, entra(t, NUNCA)); } c.restore(); letrero(c, n ? 430 : 540, 850, n ? "NOT the brakes" : "BOOM!", n ? 92 : 190, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: n ? entra(t, FRENO - 0.35) : entra(t, 0.03), ang: -0.04 });
  });
}
