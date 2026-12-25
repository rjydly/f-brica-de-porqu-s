// «And it gets worse. In one study, strangers could match purebred dogs to their owners. Just from photos.» Nora y su perro, mismo flequillo y misma mirada, giran la cabeza a la vez.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, fondo, gente, letrero, perro, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", PEOR = f.en("worse"), CASA = f.en("match"), PERROS = f.en("dogs"), FOTOS = f.en("photos");
export function pinta(c, t) {
  const w = Math.sin(t * 3), m = w > 0 ? 0.9 : -0.9, k = p.rebota(p.rango(t, CASA - 0.15, CASA + 0.15)), F = p.latido(t, FOTOS + 0.05, 0.3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PEOR, 1.02], [CASA, 1], [PERROS, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#a9d8ff", "#9ccffa", 1880, "#6f9fd0"); sombra(c, 300, 1996, 180); gente(c, { ...NORA, gafas: false }, { x: 300, suelo: 1990, alto: 920, pose: "quieto", cara: t > PEOR - 0.1 ? "duda" : "feliz", mira: m, giro: 0.05 * w, t }); sombra(c, 780, 1996, 190); c.save(); c.translate(780, 1990); c.rotate(0.05 * w); perro(c, 0, 0, 1.42, t, { mira: m, col: "#ffd2b0", pelo: "#7a3f26" }); c.restore(); if (k > 0.03 && t > CASA - 0.15) {  letrero(c, 540, 870, "MATCH", 140, { fondo: "#8fe05c", k, ang: -0.03 }); } if (F > 0) { c.fillStyle = `rgba(255,255,255,${0.55 * F})`; c.fillRect(-900, -900, 2900, 3700); }
  });
}
