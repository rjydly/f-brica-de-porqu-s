// «Send this to the person you’d share your last beans with.» Teo y Lola en el sofá, dos cucharas, una lata abierta; ella roba la última; corazones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEOT, bocadillo, corazones, fondo, gente, lata, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", COMPARTE = f.en("share"), ULTIMA = f.en("last"), ALUBIAS = f.en("beans");
const cuchara = (c, x, y, ang) => { c.save(); c.translate(x, y); c.rotate(ang); e.objeto(c, (c) => { e.caja(c, -11, -10, 22, 150, 10, "#dfe6f2"); e.pieza(c, (g) => p.ovalo(g, 0, -44, 32, 46), "#dfe6f2"); }); c.restore(); };
export function pinta(c, t) {
  const g = t > ALUBIAS - 0.1, w = Math.sin(t * 6), v = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [COMPARTE, 1.05], [ULTIMA, 1.02], [f.hasta + 0.6, 1.14]])(t) }, () => {
    fondo(c, "#ffc2d6", "#ffb6ce", 2000, "#d97a9c"); const a = [410, 1600 + (g ? 0 : 26 * v)], b = [670, g ? 1560 : 1600 - 26 * v]; gente(c, TEOT, { x: 240, suelo: 2120, alto: 980, pose: "quieto", cara: g ? "duda" : "feliz", mira: 0.8, miraY: 0.3, giro: 0.03 * w, t, manoD: a }); gente(c, LOLA, { x: 830, suelo: 2120, alto: 980, pose: "quieto", cara: g ? "contento" : "feliz", mira: -0.8, miraY: 0.3, giro: -0.03 * w, t, manoI: b }); cuchara(c, a[0] + 10, a[1] - 40, 0.5); cuchara(c, b[0] - 10, b[1] - 40, -0.5); if (g) { c.fillStyle = "#c9663c"; p.ovalo(c, b[0] - 34, b[1] - 92, 26, 16); c.fill(); } e.objeto(c, (c) => { e.caja(c, 60, 2000, 960, 70, 20, "#a8703c"); e.caja(c, 120, 2060, 840, 400, 10, "#8a5630"); }); lata(c, 540, 2006, 0.95, t, { abre: 1, mira: g ? 0.8 : 0.7 * w, cejas: g ? -0.6 : 0 }); if (t > COMPARTE) corazones(c, 540, 1240, t, { n: 6, ancho: 560, alto: 200, tam: 54 }); if (g) bocadillo(c, 580, 880, "that one's mine", 100, p.rebota(p.rango(t, ALUBIAS - 0.1, ALUBIAS + 0.1)), { ang: 0.02, lado: 1 }); void tira;
  });
}
