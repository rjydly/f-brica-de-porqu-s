// «There’s a song stuck in your head. Here’s how to kill it. With gum.» La nota salta en la cabeza de Teo; cae el chicle con capa y ella se queda helada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, chicle, estallido, fondo, gente, letrero, nota, notitas, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CANCION = f.en("song"), MATAR = f.en("kill"), CHICLE = f.en("gum");
export function pinta(c, t) {
  const u = p.rango(t, CHICLE - 0.35, CHICLE - 0.02), n = u >= 1, b = n ? 0 : 90 * Math.abs(Math.sin(t * 6)), a = n ? 0 : 0.2 * p.latido((t * 6 / Math.PI) % 1, 0, 0.2), [dx, dy] = tiembla(t, CHICLE, 0.4, 28);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[0, 1.14], [CANCION, 1.04], [MATAR, 1], [CHICLE, 1.06], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#ffd76a", "#ffce52", 1900, "#e08a4c"); notitas(c, 400, 1050, t, { alto: 280, ancho: 560 }); sombra(c, 400, 1996, 190); const r = gente(c, TEO, { x: 400, suelo: 1990, alto: 860, pose: n ? "arriba" : "cabeza", cara: n ? "contento" : "dolor", mira: n ? 0.8 : 0, giro: n ? 0 : 0.06 * Math.sin(t * 6), t }); nota(c, r.cabeza[0], r.cabeza[1] - r.radio * 1.05 - 96 - b, 0.78, t, { boca: n ? "o" : "risa", cejas: n ? -0.9 : 0.6, mira: n ? 0.9 : 0.6 * Math.sin(t * 3), plancha: 1 - a }); if (u > 0) { sombra(c, 860, 1970, 140); chicle(c, 860, p.mezcla(300, 1760, u * u), 0.92, t, { capa: 1, boca: "feliz", cejas: 0.8, mira: -0.6, brazos: [[-120, 60], [120, 60]] }); } estallido(c, 860, 1960, 360, p.rango(t, CHICLE - 0.04, CHICLE + 0.2), "#fff"); if (n) letrero(c, 800, 900, "GUM", 136, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, CHICLE, CHICLE + 0.2)), ang: 0.04 });
  });
}
