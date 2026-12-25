// «Is this the end of the world? Hold that question.» La pregunta, un cartel con cara, corre angustiada; Teo, en toalla, la cuelga en un perchero: «wait here».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEOT, fondo, gente, letrero, ojos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "is@4", MUNDO = f.en("world"), ESPERA = f.en("hold");
export function pinta(c, t) {
  const g = t > ESPERA - 0.05, k = p.suaviza(p.rango(t, ESPERA - 0.1, ESPERA + 0.3)), w = Math.sin(t * 12), x = p.mezcla(640 + 130 * Math.sin(t * 4), 760, k), y = p.mezcla(1640 - 20 * Math.abs(w), 1500, k);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [MUNDO, 1], [ESPERA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffe0b8", "#ffd9aa", 1940, "#c98a5c"); e.objeto(c, (c) => { tira(c, [980, 1990, 980, 1090], 30, "#8a5a34"); tira(c, [980, 1100, 760, 1100], 26, "#8a5a34"); e.caja(c, 900, 1970, 160, 40, 16, "#8a5a34"); }); if (g) e.objeto(c, (c) => tira(c, [760, 1100, 760, 1260], 12, "#1f1b3d")); c.save(); c.translate(x, y); c.rotate(g ? 0.08 * Math.sin(t * 3.4) : 0.08 * w); for (const q of [-1, 1]) e.objeto(c, (c) => { tira(c, [q * 90, 230, q * 100 + (g ? 0 : 50 * w * q), 330], 30, "#ff8a94"); e.caja(c, q * 100 + (g ? 0 : 50 * w * q) - 46, 316, 96, 46, 18, "#2b2a45"); }); e.objeto(c, (c) => e.caja(c, -230, -240, 460, 480, 60, "#ff8a94")); texto(c, 0, -120, "THE END", 96, { color: "#fff" }); texto(c, 0, 190, "OF THE WORLD?", 50, { color: "#fff" }); ojos(c, 0, 30, 1.5, t, { boca: g ? "raya" : "o", cejas: g ? 0.3 : -0.9, mira: g ? -0.6 : w }); c.restore(); sombra(c, 260, 1996, 170); gente(c, { ...TEOT, ropa: "#fff", franja: "#8fb4ff", pantalon: "#fff" }, { x: 260, suelo: 1990, alto: 860, pose: g ? "senala" : "cabeza", cara: g ? "listo" : "susto", mira: 0.8, giro: 0.02 * w, t }); if (g) letrero(c, 540, 870, "wait here", 122, { fondo: "#ffd23f", k: p.rebota(p.rango(t, ESPERA, ESPERA + 0.2)), ang: -0.03 });
  });
}
