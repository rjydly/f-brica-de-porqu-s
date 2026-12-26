// «So do the strangest thing. Stop.» Lola se clava en seco; la llama sigue de largo, choca con una señal de STOP y ve estrellas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, llama, LOL, enManga, sombra, texto, estallido, polvo, rayas, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", RARO = f.en("strangest"), PARA = f.en("stop");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [RARO, 1.06], [PARA, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PARA - 0.1, u = p.rango(t, PARA - 0.1, PARA + 0.15); fondo(c, "#bfe6ff", "#b0dcfa", 1880, "#6f8fd0"); if (!n) rayas(c, t, { y0: 1000, y1: 1850, dir: -1 }); sombra(c, 330, 1976, 170); const g = gente(c, LOL, { x: 330, suelo: 1970 - (n ? 0 : 30 * Math.abs(Math.sin(t * 11))), alto: 1000, pose: n ? "quieto" : "corre", ritmo: 1.6, cara: n ? "listo" : "grito", mira: 0.8, giro: n ? -0.14 * (1 - p.rango(t, PARA, PARA + 0.35)) : 0.1, t }); void g; if (n) polvo(c, 470, 1960, 170, p.rango(t, PARA - 0.1, PARA + 0.5), { color: "#fff" }); e.objeto(c, (c) => { e.caja(c, 800, 1400, 34, 580, 8, "#8a92ab"); e.pieza(c, (q) => p.poligonoRedondo(q, Array.from({ length: 8 }, (_, i) => [817 + 190 * Math.cos(i * 0.785 + 0.393), 1290 + 190 * Math.sin(i * 0.785 + 0.393)]), 14), "#ff3b4e"); }); texto(c, 817, 1296, "STOP", 118, { color: "#fff" }); const X = n ? p.mezcla(420, 740, p.llega(u)) : 180; if (n) { c.save(); c.translate(X, 1980); c.rotate(0.12 * Math.sin(t * 5)); llama(c, 0, 0, 420, t, { boca: "o", cejas: -0.7, mira: Math.cos(t * 9), miraY: Math.sin(t * 9), ancho: 0.86 }); c.restore(); for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57; e.objeto(c, (c) => e.pieza(c, (q) => p.estrella(q, X + Math.cos(a) * 170, 1500 + Math.sin(a) * 40, 5, 38, 17, a), "#ffd23f")); } estallido(c, 780, 1700, 330, u, "#fff"); } else enManga(c, [230, 1700], 330, t, { mira: 0.8 });
    if (n) letrero(c, 540, 870, "1. STOP", 150, { fondo: "#ff3b4e", color: "#fff", k: entra(t, PARA - 0.1), ang: -0.03 });
  });
}
