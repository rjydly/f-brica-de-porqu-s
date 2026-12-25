// «The ones who said I’ll stop doing something failed more often.» Teo dice «no more cookies»; la galleta, seductora, le guiña; él ya tiene la boca llena: 47 %.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, bocadillo, corazones, fondo, galleta, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "the@9", DEJAR = f.en("stop"), FALLAN = f.en("failed"), MAS = f.en("often");
export function pinta(c, t) {
  const n = t > FALLAN - 0.1, w = Math.sin(t * 6), u = p.llega(p.rango(t, DEJAR - 0.1, DEJAR + 0.5));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [DEJAR, 1], [FALLAN, 1.06], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#ffb3b8", "#ffa6ac", 1900, "#d9707c"); sombra(c, 340, 2006, 190); const r = gente(c, TEO, { x: 340, suelo: 2000, alto: 980, pose: n ? "boca" : "jarras", cara: n ? "feliz" : u > 0.7 ? "ahogo" : "enfado", mira: 0.8, giro: 0.05 * w, t }); if (n) { const [x, y] = r.cabeza; for (let i = 0; i < 9; i++) { const q = (t * 1.5 + i / 9) % 1; c.fillStyle = "#c98a4a"; p.circulo(c, x + (i % 2 ? 1 : -1) * (40 + 160 * q), y + 90 - 110 * q + 380 * q * q, 13); c.fill(); } } const gx = p.mezcla(1400, 800, u); sombra(c, gx, 1890, 150); galleta(c, gx, 1590 + 22 * w, 180, t, { boca: n ? "risa" : "feliz", brazos: 1, ang: 0.14 * Math.sin(t * 4), mira: -0.9, cejas: 0 }); if (u > 0.8) corazones(c, 800, 1360, t, { n: 6, ancho: 420, alto: 320, tam: 40 }); if (!n) bocadillo(c, 430, 830, "No more cookies!", 92, p.rebota(p.rango(t, DEJAR - 0.35, DEJAR - 0.15)), { lado: -1 }); else letrero(c, 540, 840, "only 47% made it", 100, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, FALLAN - 0.1, FALLAN + 0.1)), ang: -0.03 });
  });
}
