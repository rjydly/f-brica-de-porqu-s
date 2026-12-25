// «The jacket, though? That one’s on you. You copied the jacket.» La chaqueta, en el banquillo de los acusados, levanta las mangas; luego, Teo, bolsas en mano, silba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, bocadillo, chaqueta, fondo, gente, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "the@10", TUYO = f.en("on"), COPIA = f.en("copied");
export function pinta(c, t) {
  const n = t > f.en("you", 2) - 0.12, w = Math.sin(t * 5), k = p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.2));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [TUYO, 1.02], [f.en("you", 2) - 0.12, 1.06], [f.en("you", 2), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { fondo(c, "#c98a5c", "#bf8052", 1900, "#7a4a2a"); chaqueta(c, 540, 1690 - 10 * Math.abs(w), 1.15 * (0.7 + 0.3 * k), t, { brazos: t > f.en("though") - 0.1 ? 1 : 0, boca: t > f.en("though") - 0.1 ? "o" : "mal", mira: 0.7 * w }); e.objeto(c, (c) => { e.caja(c, 60, 1700, 960, 500, 24, "#8a5a34"); e.caja(c, 20, 1660, 1040, 80, 20, "#a86c42"); for (let i = 0; i < 4; i++) e.caja(c, 130 + i * 215, 1790, 170, 330, 14, "#7a4a2a"); }); if (t > f.en("that") - 0.1) bocadillo(c, 560, 870, "ask him!", 116, p.rebota(p.rango(t, f.en("that") - 0.1, f.en("that") + 0.1)), { ang: 0.03, lado: 1 }); return; } fondo(c, "#ffc2d6", "#ffb6ce", 1900, "#d97a9c"); e.objeto(c, (c) => { tira(c, [560, 1180, 1120, 1180], 22, "#8a92ab"); }); for (let i = 0; i < 3; i++) { c.save(); c.translate(780 + i * 250, 1190); c.rotate(0.05 * Math.sin(t * 4 + i)); chaqueta(c, 0, 300, 0.5, t, { boca: "raya", cejas: 0.3, mira: -0.8 }); c.restore(); } sombra(c, 330, 1996, 180); gente(c, EL, { x: 330, suelo: 1990, alto: 900, pose: "jarras", cara: "listo", mira: t > COPIA + 0.3 ? -0.9 : 0.6, miraY: t > COPIA + 0.3 ? -0.8 : 0, giro: 0.03 * w, t }); if (t > COPIA - 0.2) letrero(c, 540, 870, "GUILTY", 150, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, COPIA - 0.2, COPIA)), ang: -0.06 });
  });
}
