// «Leave the towel. Leave the cooler. Yes, even the inflatable flamingo.» Iris suelta la toalla, la nevera... se queda abrazada al flamenco; lo suelta; el flamenco llora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, flamenco, gente, playa, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "leave@7", TOALLA = f.en("towel"), NEVERA = f.en("cooler"), AUN = f.en("even"), FLAM = f.en("flamingo");
export function pinta(c, t) {
  const n = t > AUN - 0.35, s = p.suaviza(p.rango(t, FLAM, FLAM + 0.5)), w = Math.sin(t * 6), a = p.rango(t, TOALLA - 0.05, TOALLA + 0.45), b = p.rango(t, NEVERA - 0.05, NEVERA + 0.45);
  p.pantalla(c, { x: n ? 540 : 500, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [NEVERA, 1], [AUN, 1.06], [FLAM, 1.12], [f.hasta + 0.4, 1.06]])(t) }, () => {
    playa(c, t, { fuga: 0.9 }); if (!n) { sombra(c, 480, 2026, 180); gente(c, IRIS, { x: 480, suelo: 2020, alto: 960, pose: b > 0 ? "arriba" : "quieto", cara: "preocupado", mira: b > 0 ? 1 : -1, giro: 0.04 * w, t }); e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(330, 130, a), p.mezcla(1660, 1960, a * a) - 260 * Math.sin(Math.PI * a)); c.rotate(-2.4 * a); e.caja(c, -110, -60, 220, 120, 50, "#fff"); for (const q of [-60, 0, 60]) { c.fillStyle = "#ff5c6c"; c.fillRect(q - 14, -52, 28, 104); } c.restore(); c.save(); c.translate(p.mezcla(670, 860, b), p.mezcla(1690, 1900, b * b) - 240 * Math.sin(Math.PI * b)); c.rotate(0.35 * Math.sin(Math.PI * b)); e.caja(c, -140, -110, 280, 220, 26, "#4c8dff"); e.caja(c, -156, -150, 312, 66, 20, "#fff"); c.restore(); }); return; }
    const x = p.mezcla(350, 260, s); sombra(c, x, 2036, 180); gente(c, IRIS, { x, suelo: 2030, alto: 980, pose: s > 0.4 ? "saluda" : "empuja", cara: s > 0.4 ? "triste" : "preocupado", mira: 1, giro: 0.03 * w, t }); flamenco(c, p.mezcla(800, 830, s), p.mezcla(1850, 1960, s) + 6 * w, 1.1, t, { boca: s > 0.3 ? "mal" : "feliz", mira: -0.8, cejas: s > 0.3 ? -0.9 : 0, llora: s > 0.3 });
  });
}
