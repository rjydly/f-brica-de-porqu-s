// «When it stops, don’t relax. Earthquakes have friends. They’re called aftershocks.» Todo para; Bruno suspira; toc, toc: el terremoto vuelve con tres pequeños.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, gente, letrero, marco, mesa, sismo, sombra, temblor } from "../comun.js";
const f = voz.frase(13);
export const empieza = "when@13", RELAX = f.en("relax"), AMIGOS = f.en("friends"), REPLICAS = f.en("aftershocks");
export function pinta(c, t) {
  const n = t > f.en("earthquakes") - 0.15, k = n ? 0.9 : 0, [a, b] = temblor(t, k), w = Math.sin(t * 5), s = p.llega(p.rango(t, f.en("earthquakes") - 0.15, f.en("earthquakes") + 0.3));
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1.12], [RELAX, 1.06], [AMIGOS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    casa(c, t, { k: n ? 1 : 0.1, lampara: 0, cuadro: 1 }); marco(c, 760, 1910, 1.05, t, { cejas: n ? -0.8 : 0, boca: n ? null : "feliz", mira: -0.4, hueco: "#8fdcff" }); if (s > 0) { sismo(c, p.mezcla(1400, 760, s), 1500, 150, t, { mira: -0.8 }); [[610, 1780, 74], [770, 1840, 66], [920, 1780, 78]].forEach(([x, y, r], i) => { const u = p.rebota(p.rango(t, AMIGOS - 0.15 + i * 0.13, AMIGOS + 0.1 + i * 0.13)); if (u > 0.05) sismo(c, x, y - 30 * Math.abs(Math.sin(t * 8 + i)), r * u, t + i, { cara: "feliz", col: ["#ffb52e", "#ff8f5c", "#ff7a8a"][i], mira: -0.7 }); }); } sombra(c, 260, 2006, 180); gente(c, BRUNO, { x: 260, suelo: 2000, alto: 860, pose: n ? "cabeza" : t > RELAX - 0.4 ? "jarras" : "cuello", cara: n ? "grito" : "contento", mira: n ? 0.8 : 0, giro: 0.03 * w, t }); if (t > REPLICAS - 0.15) letrero(c, 540, 830, "aftershocks", 130, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, REPLICAS - 0.15, REPLICAS + 0.05)), ang: -0.03 });
  });
}
