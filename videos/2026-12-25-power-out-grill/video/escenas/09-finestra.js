// «You’ll just open a window? Not enough.» Lola abre la ventana; el gas, enorme, asoma el dedo por ella y se queda dentro tan ancho.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, fondo, gas, gente, letrero, manta, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "you'll@9", VENTANA = f.en("window"), NO = f.en("not");
export function pinta(c, t) {
  const a = p.llega(p.rango(t, f.en("open"), VENTANA)), g = t > NO - 0.1, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [VENTANA, 1], [NO, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#46508c", "#4d5796", 1880, "#333a70"); e.objeto(c, (c) => { e.caja(c, 90, 1060, 340, 420, 18, "#fff"); e.caja(c, 116, 1086, 288, 368, 6, "#1f2450"); }); c.fillStyle = "#fff"; for (let i = 0; i < 12; i++) { const q = (t * 0.5 + i / 12) % 1; p.circulo(c, 130 + (i * 53) % 260 + 60 * a * q, 1096 + 340 * q, 7); c.fill(); } e.objeto(c, (c) => e.caja(c, 116, 1086 + 184 * (1 - a), 288, 200, 6, "#9fd4f5")); gas(c, 700, 1400, 2, t, { boca: g ? "risa" : "raya", cejas: g ? 0.7 : 0, mira: g ? 0 : -0.8, brazos: [[-180, 10 + 10 * w], [180, 10 - 10 * w]] }); sombra(c, 260, 1996, 160); const r = gente(c, LOL, { x: 260, suelo: 1990, alto: 700, pose: g ? "quieto" : "arriba", cara: g ? "preocupado" : "listo", mira: g ? 0.8 : 0, miraY: g ? -0.4 : -0.6, t }); manta(c, r); if (g) letrero(c, 540, 870, "NOPE", 150, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, NO - 0.1, NO + 0.1)), ang: -0.04 });
  });
}
