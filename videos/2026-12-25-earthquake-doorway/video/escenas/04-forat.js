// «But you don’t live in a mud house. In your house, a doorway is just a hole in the wall.» La casa de Bruno, moderna, con cara; zoom a la puerta: un agujero, por el que pasa el gato.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, flecha, gente, letrero, marco, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "but@4", CASA = f.en("your"), AGUJERO = f.en("hole");
export function pinta(c, t) {
  const n = t > CASA - 0.1, w = Math.sin(t * 5), g = p.rango(t, AGUJERO - 0.6, f.hasta + 0.5);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [CASA - 0.1, 1.12], [CASA, 1], [AGUJERO, 1.1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7ed06a"; c.fillRect(-900, 1780, 2900, 1800); c.fillStyle = "#fff"; for (const [x, y] of [[200, 720], [900, 800]]) { p.nube(c, x + 16 * Math.sin(t), y, 220, 84); c.fill(); } e.objeto(c, (c) => { c.save(); c.translate(600, 1800); c.scale(1 + 0.01 * w, 1 - 0.01 * w); e.caja(c, -360, -640, 720, 640, 14, "#fff"); e.pieza(c, (h) => p.poligono(h, [[-420, -620], [0, -900], [420, -620]]), "#ff5c5c"); for (const s of [-1, 1]) e.caja(c, s * 220 - 70, -300, 140, 150, 10, "#8fdcff"); e.caja(c, -75, -290, 150, 290, 10, "#4c8dff"); ojos(c, 0, -450, 1.9, t, { boca: "feliz" }); c.restore(); }); sombra(c, 200, 1996, 150); gente(c, BRUNO, { x: 200, suelo: 1990, alto: 700, pose: "jarras", cara: "listo", mira: 0.6, giro: 0.05 * w, t }); return; }
    casa(c, t, { k: 0.15, lampara: 0 }); marco(c, 540, 1910, 1.16, t, { boca: t > AGUJERO ? "mal" : "feliz", cejas: t > AGUJERO ? -0.8 : 0, hueco: "#8fdcff" }); c.save(); c.beginPath(); c.rect(330, 990, 420, 920); c.clip(); c.fillStyle = "#7ed06a"; c.fillRect(300, 1720, 500, 200); c.restore(); if (g > 0) { const x = p.mezcla(120, 900, g); e.objeto(c, (c) => { c.save(); c.translate(x, 1940); for (const q of [-70, -40, 40, 70]) tira(c, [q, -60, q + 16 * Math.sin(t * 14 + q), 0], 20, "#ff9a3d"); tira(c, [-90, -90, -150, -140, -130 + 14 * w, -210], 22, "#ff9a3d"); e.caja(c, -100, -140, 200, 96, 46, "#ff9a3d"); for (const q of [70, 130]) e.pieza(c, (h) => p.poligono(h, [[q - 24, -200], [q + 24, -200], [q, -258]]), "#ff9a3d"); e.bola(c, 100, -168, 62, "#ff9a3d"); ojos(c, 106, -172, 0.52, t, { boca: "feliz", mira: 0.8 }); c.restore(); }); } if (t > AGUJERO - 0.15) letrero(c, 540, 1350, "a hole", 140, { k: p.rebota(p.rango(t, AGUJERO - 0.15, AGUJERO + 0.05)), ang: -0.05 });
  });
}
