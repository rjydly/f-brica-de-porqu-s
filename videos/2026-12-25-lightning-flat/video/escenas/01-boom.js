// «You’re outside, and the sky goes boom. Never lie down flat.» Cae un rayo detrás de Lola, que da un bote y se tira al suelo en plancha: prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, chispa, destello, estallido, gente, polvo, prohibido, relampago, sombra, texto, tiembla, tormenta } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, BOOM = f.en("boom"), NUNCA = f.en("never"), PLANO = f.en("flat");
export function pinta(c, t) {
  const F = Math.max(relampago(t, 0.02), relampago(t, BOOM)), b = p.rango(t, BOOM, BOOM + 0.4), k = p.rango(t, NUNCA - 0.1, NUNCA + 0.28), [a, d] = tiembla(t, BOOM, 0.5, 30), w = Math.sin(t * 8), ya = k >= 1;
  p.pantalla(c, { x: 540 + a, y: p.mezcla(1110, 1200, k) + d, zoom: p.recorrido([[0, 1.02], [BOOM, 1.12], [NUNCA, 1.04], [f.hasta + 0.4, 1.18]])(t) }, () => {
    tormenta(c, t, { flash: 0.6 * F }); if (t < 0.4) chispa(c, 880, 400, 800, 1640, p.rango(t, -0.1, 0.05), { semilla: "a" }); if (t > BOOM && t < BOOM + 0.42) { chispa(c, 260, 380, 210, 1640, p.rango(t, BOOM, BOOM + 0.05), { semilla: "b", w: 40 }); } sombra(c, 540, 1846, ya ? 330 : 170); if (!ya) gente(c, LOLA, { x: 540 - 120 * k, suelo: 1840 - 130 * Math.sin(Math.PI * b) - 90 * k * k, alto: 880, pose: b > 0 && b < 1 ? "cae" : k > 0 ? "cae" : "tiembla", cara: t > BOOM || t < 0.5 ? "grito" : "susto", mira: t > BOOM ? -1 : 1, miraY: -0.7, giro: 1.3 * k * k + 0.03 * w, t }); else { c.save(); c.translate(560, 1770 + 5 * Math.sin(t * 40)); c.rotate(Math.PI / 2); gente(c, LOLA, { x: 0, suelo: 400, alto: 820, pose: "tiembla", cara: "susto", mira: 0, t }); c.restore(); polvo(c, 760, 1850, 260, p.rango(t, NUNCA + 0.28, NUNCA + 0.8)); polvo(c, 340, 1850, 260, p.rango(t, NUNCA + 0.28, NUNCA + 0.8), { dir: -1 }); } if (t > BOOM - 0.05 && t < NUNCA) texto(c, 540, 780, "BOOM!", 250, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, BOOM - 0.05, BOOM + 0.12)), ang: -0.06 }); prohibido(c, 540, 1420, 190, t > PLANO - 0.15 ? p.rebota(p.rango(t, PLANO - 0.15, PLANO + 0.05)) : 0); destello(c, F);
  });
}
