// «Don’t make a gold record, with greetings in fifty-five languages.» El disco de oro gira orgulloso; saludos en idiomas brotan alrededor; contador hasta 55.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { az, bocadillo, disco, letrero, rayos } from "../comun.js";
const f = voz.frase(2);
export const empieza = "don't@2", ORO = f.en("gold"), SALUDOS = f.en("greetings"), IDIOMAS = f.en("languages");
const HOLAS = ["hola", "bonjour", "ciao", "hallo", "ola", "salut", "hej", "ahoj"];
export function pinta(c, t) {
  const g = t > SALUDOS - 0.2, w = Math.sin(t * 4), n = Math.round(55 * p.rango(t, SALUDOS, IDIOMAS - 0.2));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.14], [ORO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#5a4ab8", "#6454c6", 1620); disco(c, 540, 1620 + 12 * w, 330 * (0.4 + 0.6 * p.rebota(p.rango(t, f.desde, f.desde + 0.35))), t * 1.6, t, { boca: g ? "risa" : "feliz", mira: 0.6 * w }); if (g) HOLAS.forEach((s, i) => { const T = SALUDOS + i * (IDIOMAS - SALUDOS) / 8, q = p.rango(t, T, T + 0.2); if (q <= 0) return; const a = -2.9 + i * 0.83 + (i > 3 ? 0.35 : 0), x = i % 2 ? 830 : 250, y = 1130 + Math.floor(i / 2) * 270 + 14 * Math.sin(t * 4 + i); void a; bocadillo(c, x, y, s, 62, p.rebota(q), { ang: 0.08 * (az(i) - 0.5), lado: i % 2 ? -1 : 1 }); }); letrero(c, 540, 870, g ? `${n} hellos` : "solid drama", 126, { fondo: "#ffd23f", k: p.rebota(p.rango(t, g ? SALUDOS - 0.2 : ORO - 0.2, (g ? SALUDOS - 0.2 : ORO - 0.2) + 0.2)), ang: -0.03 });
  });
}
