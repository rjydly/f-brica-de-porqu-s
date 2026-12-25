// «You were the empty one. And now, somebody is eating.» El restaurante vacío tiene la cara y el pelo de Teo; se enciende y dentro Nora cena con velas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, corazones, estallido, fondo, gente, letrero, ojos, sombra, texto } from "../comun.js";
import { calle } from "./05-locals.js";
const f = voz.frase(7);
export const empieza = "you@7", VACIO = f.en("empty"), AHORA = f.en("now"), COME = f.en("eating");
export function pinta(c, t) {
  const n = t > AHORA - 0.05, w = Math.sin(t * 6), z = p.suaviza(p.rango(t, AHORA, COME)), m = Math.abs(Math.sin(t * 8));
  p.pantalla(c, { x: 540, y: p.mezcla(1150, 1120, z), zoom: p.recorrido([[f.desde, 1], [AHORA, 1.04], [COME, 1.09], [f.hasta + 0.4, 1.12]])(t) }, () => {
    calle(c, t); if (!n) { c.fillStyle = "rgba(38,35,90,0.45)"; c.fillRect(-900, -900, 2900, 3700); } e.objeto(c, (c) => { c.save(); c.translate(540, 1800); c.scale(1 + 0.012 * w, 1 - 0.012 * w); for (let i = 0; i < 9; i++) e.bola(c, -340 + i * 85, -960 - 60 * Math.sin((i + 0.5) / 9 * Math.PI), 84, "#2c2029"); e.caja(c, -400, -950, 800, 950, 24, "#b97a50"); for (const q of [-1, 1]) e.bola(c, q * 412, -760, 54, "#b97a50"); e.caja(c, -330, -460, 660, 400, 20, n ? "#ffe9a8" : "#3a3560"); for (let i = 0; i < 8; i++) e.pieza(c, (g) => { g.beginPath(); g.roundRect(-400 + i * 100, -530, 100, 96, [0, 0, 44, 44]); }, i % 2 ? "#fff" : "#17b3a3"); ojos(c, 0, -770, 2.6, t, { boca: n ? "feliz" : "mal", cejas: n ? 0 : -0.8 }); c.restore(); }); if (n) { c.save(); c.beginPath(); c.rect(224, 1356, 632, 370); c.clip(); gente(c, NORA, { x: 540, suelo: 2030, alto: 660, pose: "quieto", cara: m > 0.5 ? "feliz" : "contento", mira: 0, giro: 0.03 * w, t, manoI: [420, 1690] }); e.objeto(c, (c) => { e.caja(c, 230, 1676, 620, 80, 6, "#fff"); for (const x of [300, 780]) { e.caja(c, x - 14, 1590, 28, 90, 6, "#ffd8e6"); e.pieza(c, (g) => p.ovalo(g, x + 3 * w, 1566, 13, 24 + 5 * m), "#ff9a3d"); } }); c.restore(); corazones(c, 540, 1350, t, { n: 7, ancho: 860, alto: 400, tam: 36 }); } estallido(c, 540, 1500, 620, p.rango(t, AHORA - 0.05, AHORA + 0.2), "#ffe04a"); if (t > VACIO - 0.2 && !n) letrero(c, 540, 1600, "OPEN (please)", 84, { k: p.rebota(p.rango(t, VACIO - 0.2, VACIO)), ang: 0.05 + 0.03 * w });
  });
}
