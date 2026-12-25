// «Send this to the friend who’s about to ask you for a ride. And say no to the piano.» De noche, el coche de Bruno rumbo al aeropuerto con Nora feliz; el piano, atado al techo, encantado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, campo, coche, gente, letrero, piano, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", VIAJE = f.en("ride"), PIANO = f.en("piano");
export function pinta(c, t) {
  const w = Math.sin(t * 13), k = p.rango(t, f.en("say") - 0.2, f.en("say") + 0.1), y = p.mezcla(-900, 0, p.llega(k)), b = 10 * Math.abs(w), q = p.latido(t, f.en("say") + 0.1, 0.16);
  p.pantalla(c, { x: 540, y: 1200 + 20 * q, zoom: p.recorrido([[f.desde, 1.08], [VIAJE, 1.02], [f.en("say"), 1], [f.hasta + 0.6, 1.08]])(t) }, () => {
    campo(c, t, { vx: t * 800, cielo: "#8f9cf0" }); coche(c, 540, 1920, 1.12, t, { gira: t * 12, bota: 8 + 22 * q, col: "#4cc3a0", boca: k > 0.5 ? "mal" : "feliz", cejas: k > 0.5 ? -0.8 : 0, dentro: (c) => { gente(c, NORA, { x: -100, suelo: 46, alto: 450, pose: "quieto", cara: "contento", mira: 0.6, t }); gente(c, BRUNO, { x: 75, suelo: 46, alto: 450, pose: "quieto", cara: k > 0.5 ? "enfado" : "dormido", mira: 0.6, t }); } }); if (k > 0) { piano(c, 500, 1462 - b + y, 0.72, t, { ang: 0.02 * w, mira: 0.6, brazo: 1, cejas: 0 }); if (k >= 1) e.objeto(c, (c) => { for (const x of [330, 640]) tira(c, [x, 1040 - b, x, 1470 - b], 13, "#ffd23f"); }); letrero(c, 540, 870, "SAY NO", 140, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, PIANO - 0.25, PIANO - 0.05)), ang: -0.04 }); } else if (t > VIAJE - 0.2) letrero(c, 540, 870, "AIRPORT >", 116, { fondo: "#4c8dff", color: "#fff", k: p.rebota(p.rango(t, VIAJE - 0.2, VIAJE)), ang: 0.03 });
  });
}
