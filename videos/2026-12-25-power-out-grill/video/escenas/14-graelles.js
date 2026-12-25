// «Send this to the friend who owns more grills than chairs.» Bruno, con delantal y espátula, entre barbacoas que saludan; una sola silla, triste.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, barbacoa, bocadillo, fondo, gente, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGO = f.en("friend"), PARRILLAS = f.en("grills"), SILLAS = f.en("chairs");
export function pinta(c, t) {
  const w = Math.sin(t * 6), P = [[170, 1880, 0.62, "#4cc3ff"], [900, 1880, 0.62, "#8fe05c"], [330, 1800, 0.5, "#ffb52e"], [750, 1800, 0.5, "#a06bff"], [150, 2050, 0.74, "#e8433c"], [930, 2050, 0.74, "#ff5c8a"]];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PARRILLAS, 1], [SILLAS, 1.02], [f.hasta + 0.6, 1.08]])(t) }, () => {
    fondo(c, "#9ed8f0", "#92d0ea", 1720, "#8cc86a"); P.slice(0, 4).sort((a, b) => a[1] - b[1]).forEach(([x, y, s, col], i) => { const k = p.rebota(p.rango(t, PARRILLAS - 0.6 + i * 0.1, PARRILLAS - 0.35 + i * 0.1)); if (k > 0.02) barbacoa(c, x, y, s * k, t + i, { col, humo: 1, mira: x < 540 ? 0.6 : -0.6, ang: 0.03 * Math.sin(t * 5 + i) }); }); sombra(c, 540, 1936, 170); const r = gente(c, { ...BRUNO, ropa: "#fff" }, { x: 540, suelo: 1930, alto: 840, pose: "arriba", cara: "contento", mira: 0, giro: 0.05 * w, t }); e.objeto(c, (c) => { const [x, y] = r.pecho, R = r.radio; e.caja(c, x - R * 0.5, y + R * 0.05, R, R * 1.2, R * 0.2, "#ff5c5c"); const [a, b] = r.manoD; tira(c, [a, b, a + 16, b - 90], 16, "#8a92ab"); e.caja(c, a - 22, b - 190, 80, 104, 12, "#c9cfe0"); }); P.slice(4).forEach(([x, y, s, col], i) => barbacoa(c, x, y, s * p.rebota(p.rango(t, PARRILLAS - 0.2 + i * 0.1, PARRILLAS + 0.05 + i * 0.1)), t + i, { col, humo: 0, mira: x < 540 ? 0.6 : -0.6 })); if (t > SILLAS - 0.4) { const k = p.rebota(p.rango(t, SILLAS - 0.4, SILLAS - 0.2)); c.save(); c.translate(540, 2085); c.scale(k * 0.9, k * 0.9); e.objeto(c, (c) => { e.caja(c, -80, -260, 160, 150, 16, "#c98a4c"); e.caja(c, -96, -120, 192, 40, 10, "#c98a4c"); for (const q of [-80, 60]) e.caja(c, q, -84, 22, 90, 6, "#8a5a34"); }); ojos(c, 0, -196, 0.85, t, { boca: "mal", cejas: -0.8 }); c.restore(); } if (t > AMIGO - 0.1) bocadillo(c, 540, 880, "who's hungry?", 104, p.rebota(p.rango(t, AMIGO - 0.1, AMIGO + 0.1)), { ang: -0.02, lado: -1 });
  });
}
