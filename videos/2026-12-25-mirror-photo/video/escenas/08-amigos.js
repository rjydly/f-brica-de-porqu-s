// «And their friends? They liked the other one. The one in the photo.» Tres amigos ante los mismos dos retratos; a la de tres, todos señalan la foto; Iris, boquiabierta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, TEO, corazones, foto, gente, letrero, rayos } from "../comun.js";
import { RETRATO } from "./07-prueba.js";
const f = voz.frase(8);
export const empieza = "and@8", OTRA = f.en("other"), FOTO = f.en("photo");
export function pinta(c, t) {
  const n = t > OTRA - 0.15, k = n ? p.rebota(p.rango(t, OTRA - 0.15, OTRA + 0.1)) : 0, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [OTRA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#3f7fd0", "#4c8bdb", 1200); foto(c, 810, 1200, 0.8 * (1 - 0.14 * k), 0.05, (c) => RETRATO(c, t, 1, n ? "triste" : "contento"), { fondo: n ? "#8b93a8" : "#ffc4dd" }); foto(c, 270, 1200, 0.8 * (1 + 0.16 * k), -0.05 + 0.03 * w * k, (c) => RETRATO(c, t, 0), { fondo: "#8fd0ff" }); [["PHOTO", 270], ["MIRROR", 810]].forEach(([d, X], i) => letrero(c, X, 860, d, 92, { fondo: i ? "#1f1b3d" : "#3fbf7f", color: "#fff", k: (i ? 1 : 1 + 0.12 * k) * p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.1)), ang: i ? 0.03 : -0.03 })); [[TEO, 200], [BRUNO, 500], [LOLA, 800]].forEach(([q, x], i) => gente(c, q, { x, suelo: 2130 - (n ? 30 * p.latido(t, OTRA + 0.05 + i * 0.06, 0.3) : 0), alto: 700, pose: n ? (i ? "senala" : "arriba") : "piensa", cara: n ? "contento" : "duda", mira: n ? (i ? -1 : 0.2) : i === 1 ? w : i ? -1 : 1, miraY: -0.5, giro: 0.04 * Math.sin(t * 5 + i), t: t + i })); if (n) corazones(c, 90, 1400, t, { n: 5, ancho: 160, alto: 380 });
  });
}
