// «But the best trick is boring. Go slow. And leave a lot of space.» Una tortuga con bufanda adelanta al coche y saluda; entre los dos coches, un hueco enorme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, coche, flecha, gente, hielera, letrero, nieva, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "but@12", ABURRE = f.en("boring"), LENTO = f.en("slow"), HUECO = f.en("space");
export function pinta(c, t) {
  const g = t > f.en("leave") - 0.2, w = Math.sin(t * 6), X = p.recorrido([[f.desde, -160], [LENTO + 0.4, 860], [f.hasta, 1240]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [ABURRE, 1], [f.en("leave") - 0.2, 1.05], [f.hasta + 0.4, 1]])(t) }, () => {
    hielera(c, t, { avance: t * 60 }); if (!g) { coche(c, 480, 1960, 1, t, { gira: t, boca: "raya", mira: 0.8, cejas: 0, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "quieto", cara: "normal", mira: 0.8, t }) }); sombra(c, X, 2126, 170); e.objeto(c, (c) => { for (const q of [-90, 80]) e.caja(c, X + q - 26 + 22 * w * Math.sign(q), 2050, 52, 76, 18, "#6fc06a"); tira(c, [X + 130, 2030, X + 200, 1960], 60, "#8fd88a"); e.bola(c, X + 220, 1920, 74, "#8fd88a"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(X - 170, 2070); h.quadraticCurveTo(X - 160, 1870, X, 1870); h.quadraticCurveTo(X + 160, 1870, X + 170, 2070); h.closePath(); }, "#4f9a5c"); e.caja(c, X + 140, 1976, 130, 38, 16, "#e8334f"); tira(c, [X + 150, 1995, X + 60, 1990 + 16 * w], 26, "#e8334f"); }); ojos(c, X + 236, 1912, 0.62, t, { boca: "feliz", mira: -0.6 }); } else { coche(c, 150, 2020, 0.62, t, { gira: t, boca: "feliz", mira: 0.8 }); coche(c, 930, 2020, 0.62, t, { gira: t, boca: "feliz", mira: -0.8, col: "#5cc0a8" }); const k = p.suaviza(p.rango(t, f.en("leave") - 0.1, HUECO)); flecha(c, 560, 1690, 300, 0, "#fff", { k }); flecha(c, 520, 1690, 300, Math.PI, "#fff", { k }); } nieva(c, t); letrero(c, 540, 870, g ? "sooo much space" : t > LENTO - 0.2 ? "beep beep" : "boring!", g ? 100 : 128, { fondo: g ? "#8fe05c" : t > LENTO - 0.2 ? "#ffd23f" : "#fff", k: p.rebota(p.rango(t, g ? HUECO - 0.4 : t > LENTO - 0.2 ? LENTO - 0.2 : ABURRE - 0.2, (g ? HUECO - 0.4 : t > LENTO - 0.2 ? LENTO - 0.2 : ABURRE - 0.2) + 0.2)), ang: -0.03 });
  });
}
