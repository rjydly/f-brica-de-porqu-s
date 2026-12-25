// «And if he attacks, fight. In California, a woman of sixty-five beat one off her husband. With a log.» El puma salta; una señora de pelo blanco, con un tronco, ¡pam!; el puma se va con chichón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, estallido, gente, letrero, monte, puma, sombra, tiembla, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", LUCHA = f.en("fight"), MUJER = f.en("woman"), PEGA = f.en("beat"), TRONCO = f.en("log");
const SENORA = { ...NORA, colorPelo: "#e8e8f0", ropa: "#ff5c8a", franja: "#ffffff", gafas: true };
export function pinta(c, t) {
  const T = PEGA + 0.05, g = p.latido(t, T, 0.16), n = t > T, [dx, dy] = tiembla(t, T, 0.4, 32), v = p.rango(t, T, T + 0.7), h = p.suaviza(p.rango(t, f.en("in") - 0.15, MUJER)), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.08], [LUCHA, 1.04], [MUJER, 1], [T, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    monte(c, t, { cielo: "#bfe8c8", lejos: "#7fbf8a", cerca: "#4f9a68", suelo: "#a88a5c" }); const px = n ? p.mezcla(330, -20, v) : p.mezcla(180, 330, p.rango(t, f.desde, T)), py = 1980 - (n ? 170 * Math.sin(Math.PI * v) : 0); sombra(c, px, 1990, 270); puma(c, px, py, 0.86, t, { boca: n ? "o" : "risa", cejas: n ? -0.9 : 0.9, miraX: 0.8, orejas: n ? 1 : 0, chichon: n ? 1 : 0, baja: n ? 0.2 : 0.35, cierra: n && v < 0.6 ? 1 : 0 }); sombra(c, 920, 1996, 150); gente(c, ABUELO, { x: 930, suelo: 1990, alto: 760, pose: n ? "arriba" : "tiembla", cara: n ? "contento" : "susto", mira: -0.8, t }); const x = p.mezcla(1400, 660, h); if (h > 0) { sombra(c, x, 2010, 170); const a = n ? -1.15 + 0.25 * w * 0.3 : -0.1 - 0.9 * p.rango(t, PEGA - 0.12, T) - 0.1, r = gente(c, SENORA, { x, suelo: 2005, alto: 880, pose: "empuja", cara: n ? "listo" : "enfado", mira: -0.9, giro: -0.1 * g, t, manoI: [x - 170, 1530 + (n ? 20 : -40)], manoD: [x - 120, 1565 + (n ? 20 : -30)] }); c.save(); c.translate(r.manoI[0], r.manoI[1]); c.rotate(a); e.objeto(c, (c) => { e.caja(c, -46, -330, 92, 390, 34, "#8a5a34"); e.pieza(c, (q) => p.ovalo(q, 0, -330, 46, 24), "#e8c48a"); tira(c, [40, -170, 92, -220], 26, "#8a5a34"); }); c.restore(); } estallido(c, 520, 1560, 460, p.rango(t, T - 0.03, T + 0.22), "#ffe04a"); if (t > TRONCO - 0.2) letrero(c, 540, 860, "with a log", 126, { fondo: "#ffd23f", k: p.rebota(p.rango(t, TRONCO - 0.2, TRONCO)), ang: -0.03 }); else if (t > LUCHA - 0.15 && t < f.en("in") + 0.1) letrero(c, 540, 860, "FIGHT", 160, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, LUCHA - 0.15, LUCHA + 0.05)), ang: -0.04 });
  });
}
