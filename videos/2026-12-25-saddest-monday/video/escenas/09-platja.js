// «You’re sad? What a surprise. Look, a beach.» La maleta, vendedora, tira de un telón gris con lluvia y detrás hay una playa con palmera; Samir, con la boca abierta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAM, gente, letrero, maleta, nube, palmera, playa, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "you're@9", TRISTE = f.en("sad"), SORPRESA = f.en("surprise"), PLAYA = f.en("beach");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.en("look") - 0.1, PLAYA + 0.1)), w = Math.sin(t * 6), X = 1200 * (1 - u) - 120;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [SORPRESA, 1], [PLAYA, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    playa(c, t); palmera(c, 560, 1800, 1.1, t); c.save(); c.beginPath(); c.rect(-900, -900, X + 900, 3700); c.clip(); c.fillStyle = "#8a93ae"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7d86a2"; for (let i = 0; i < 16; i++) c.fillRect(-300 + i * 130, -900, 50, 3700); c.fillStyle = "#5f6884"; c.fillRect(-900, 1900, 2900, 900); nube(c, 720, 1170, 0.9, t, { mira: 0.3 }); c.restore(); if (u > 0) { c.fillStyle = "#1f1b3d"; c.fillRect(X - 6, -900, 13, 3700); } sombra(c, 280, 2004, 170); gente(c, SAM, { x: 280, suelo: 2000, alto: 920, pose: u > 0.5 ? "arriba" : "quieto", cara: u > 0.5 ? "feliz" : "triste", mira: u > 0.5 ? 0.5 : 0.4, giro: 0.02 * w, t }); sombra(c, 800, 2034, 190); maleta(c, 800, 2030, 1.0, t, { boca: "risa", mira: -0.7, brazos: u > 0 ? [[-250, -330 + 20 * w], [260, -260]] : [[-240, -230 + 14 * w], [240, -230 - 14 * w]] }); letrero(c, 540, 870, u > 0.3 ? "only $999!" : t > SORPRESA - 0.4 ? "what a surprise" : "sad?", u > 0.3 ? 128 : 104, { fondo: u > 0.3 ? "#ffe04a" : "#fff", k: p.rebota(p.rango(t, u > 0.3 ? PLAYA - 0.25 : t > SORPRESA - 0.4 ? SORPRESA - 0.4 : TRISTE - 0.1, (u > 0.3 ? PLAYA - 0.25 : t > SORPRESA - 0.4 ? SORPRESA - 0.4 : TRISTE - 0.1) + 0.2)), ang: -0.03 });
  });
}
