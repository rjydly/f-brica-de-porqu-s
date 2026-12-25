// «So it throws the burning oil up. You had a pan on fire. Now you have a ceiling on fire.» La llamarada sale disparada hasta el techo; Samir, tiznado; el techo, con cara, grita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, cocina, estallido, gente, llama, sarten, sombra, tiembla } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", ARRIBA = f.en("up"), SARTEN = f.en("pan"), TECHO = f.en("ceiling");
export function pinta(c, t) {
  const u = p.rango(t, ARRIBA - 0.25, ARRIBA + 0.05), [dx, dy] = tiembla(t, ARRIBA, 0.5, 40), n = t > ARRIBA - 0.05, k = p.rango(t, TECHO - 0.3, TECHO + 0.1), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540 + dx, y: p.recorrido([[f.desde, 1200], [SARTEN, 1200], [TECHO, 1120]])(t) + dy, zoom: p.recorrido([[f.desde, 1.1], [ARRIBA, 1], [TECHO, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    cocina(c, t, { campana: 0, a: n ? "#ffb27a" : "#9fe0d0", b: n ? "#ffa76b" : "#93d8c7" }); const h = p.mezcla(430, 760, u) - 160 * p.suaviza(p.rango(t, ARRIBA + 0.25, SARTEN)); e.objeto(c, (c) => e.caja(c, -300, -900, 1700, 1640, 6, n ? "#e8c9a0" : "#f3e6d0")); if (k > 0) { c.save(); c.translate(0, 1476); c.scale(1, -1); for (let i = 0; i < 6; i++) llama(c, 90 + i * 180, 744, 190 * k, t + i * 0.7, { cara: 0 }); c.restore(); } llama(c, 740, 1450, h, t, { ancho: h > 650 ? 0.7 : 1, boca: "risa" }); sarten(c, 740, 1430, 0.92, t, { cara: "mal" }); estallido(c, 740, 1180, 620, p.rango(t, ARRIBA - 0.1, ARRIBA + 0.2), "#ffe04a"); sombra(c, 230, 2006, 170); const r = gente(c, n ? { ...SAMIR, ropa: "#4a4a55", franja: "#5c5c68", piel: "morena" } : SAMIR, { x: 230, suelo: 2000, alto: 860, pose: n ? "cabeza" : "arriba", cara: n ? "susto" : "feliz", mira: n ? 0.4 : 0.8, miraY: k > 0 ? -0.9 : 0, giro: 0.03 * w, t }); if (n) { c.fillStyle = "rgba(40,36,48,0.55)"; const [x, y] = r.cabeza, R = r.radio; for (const [a, b, q] of [[-0.5, 0.35, 0.2], [0.45, -0.1, 0.16], [0.1, 0.62, 0.14]]) { p.circulo(c, x + a * R, y + b * R, q * R); c.fill(); } }
  });
}
