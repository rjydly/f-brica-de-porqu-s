// «One zipper. And the whole genius comes down.» La cremallera se abre por en medio de la torre de libros; los libros se separan y Bruno cae al suelo, las gafas torcidas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, cremallera, estallido, gente, libros, polvo, rayos, sombra, tiembla, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "one@12", CREMA = f.en("zipper"), GENIO = f.en("genius"), ABAJO = f.en("down");
export function pinta(c, t) {
  const g = p.rango(t, GENIO - 0.1, ABAJO), a = p.suaviza(p.rango(t, CREMA - 0.1, GENIO)), y = p.mezcla(1560, 2060, g * g), n = g >= 1, w = Math.sin(t * 6), [dx, dy] = tiembla(t, ABAJO, 0.5, 34);
  p.pantalla(c, { x: 540 + dx, y: p.mezcla(1150, 1225, a) + dy, zoom: p.recorrido([[f.desde, 1.08], [GENIO, 1], [ABAJO, 1.04], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#d9489a", "#e257a6", 1200); sombra(c, 540, 2076, 340); libros(c, 540, 2070, 6, t, { ancho: 560, tiembla: a, abre: p.suaviza(g) }); if (g < 0.7) e.objeto(c, (c) => { for (let i = 0; i < 12; i++) { const Y = 1580 + i * 42, on = Y < 1580 + 500 * a; for (const q of [-1, 1]) e.caja(c, 540 + q * (on ? 26 : 8) - (q < 0 ? 36 : 0), Y + (q > 0 ? 14 : 0), 36, 20, 5, "#ffd23c", { grosor: 5 }); } e.caja(c, 486, 1550 + 460 * a, 108, 120, 30, "#c5cbdd"); e.caja(c, 516, 1650 + 460 * a, 48, 110, 22, "#aab2cc"); }); gente(c, LISTO, { x: 540, suelo: n ? 2070 : y, alto: 820, pose: n ? "sentado" : g > 0 ? "cae" : "jarras", cara: n ? "preocupado" : g > 0 ? "grito" : a > 0.1 ? "duda" : "listo", mira: 0, miraY: a > 0.1 && !n ? 0.8 : 0, giro: (g > 0 && !n ? 0.12 : 0.04) * w, t }); if (n) { polvo(c, 540, 2060, 520, p.rango(t, ABAJO, ABAJO + 0.8)); for (let i = 0; i < 5; i++) { const q = t * 4 + (i * Math.PI * 2) / 5; texto(c, 540 + 230 * Math.cos(q), 1210 + 46 * Math.sin(q), "?", 90, { color: "#ffe04a", contorno: "#1f1b3d" }); } } estallido(c, 540, 1950, 560, p.rango(t, ABAJO, ABAJO + 0.2), "#ffe04a");
  });
}
