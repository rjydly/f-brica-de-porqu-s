// «And don’t peek. Give it time to cool. If it’s quiet, it’s not finished. It’s waiting.» Samir, tentado, acerca la mano a la tapa; por la rendija, oscuridad y dos ojos de fuego.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, cocina, gente, letrero, ojos, sarten, sombra, tapa } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", MIRES = f.en("peek"), ENFRIA = f.en("cool"), ESPERA = f.en("waiting");
export function pinta(c, t) {
  const n = t > f.en("if") - 0.15, a = n ? p.suaviza(p.rango(t, f.en("quiet"), ESPERA)) : 0, w = Math.sin(t * 5), g = p.recorrido([[f.desde, 0], [MIRES - 0.1, 1], [MIRES + 0.25, 0.2], [ENFRIA, 0.1]])(t);
  p.pantalla(c, { x: n ? p.recorrido([[f.en("if") - 0.15, 640], [ESPERA, 720]])(t) : 540, y: n ? 1260 : 1150, zoom: n ? p.recorrido([[f.en("if") - 0.15, 1.2], [ESPERA, 1.6], [f.hasta + 0.4, 1.7]])(t) : p.recorrido([[f.desde, 1], [MIRES, 1.06], [ENFRIA, 1]])(t) }, () => {
    cocina(c, t, { campana: 0, a: n ? "#3f3a78" : "#9fe0d0", b: n ? "#38336e" : "#93d8c7", s: n ? "#2a2658" : "#d9a066" }); if (a > 0) { e.objeto(c, (c) => e.caja(c, 530, 1420 - 110 * a, 420, 110 * a + 14, 20, "#17122e")); c.save(); c.beginPath(); c.rect(536, 1424 - 110 * a, 408, 110 * a); c.clip(); for (const q of [-1, 1]) { c.fillStyle = "#ffb52e"; p.ovalo(c, 740 + q * 66, 1372, 44, 30, q * 0.25); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, 740 + q * 66 - 14 * w, 1374, 13); c.fill(); } c.restore(); } sarten(c, 740, 1430, 0.92, t); tapa(c, 740, 1415 - 112 * a, 0.92, t, { boca: a > 0.3 ? "o" : "feliz", cejas: a > 0.3 ? -0.8 : 0, mira: -0.6, ang: 0.02 * w * (a > 0 ? 1 : 0) }); if (!n) { sombra(c, 220, 2006, 160); gente(c, SAMIR, { x: 260, suelo: 2000, alto: 840, pose: "senala", cara: g > 0.6 ? "listo" : "preocupado", mira: 0.9, giro: 0.06 * g, t, manoD: [p.mezcla(470, 515, g), p.mezcla(1530, 1400, g)] }); if (t > ENFRIA - 0.3) letrero(c, 540, 860, "not yet", 130, { fondo: "#8fdcff", k: p.rebota(p.rango(t, ENFRIA - 0.3, ENFRIA - 0.1)), ang: 0.03 }); }
  });
}
