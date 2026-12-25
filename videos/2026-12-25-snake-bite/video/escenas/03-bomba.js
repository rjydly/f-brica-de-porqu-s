// «Scientists tested it. With a pump, and fake venom. It got out zero point zero four percent.» Una bomba con cara se deja los pulmones; en el bote, una gota ridícula; el marcador dice 0.04 %.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, estallido, fondo, gente, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "scientists@3", BOMBA = f.en("pump"), CERO = f.en("zero"), FIN = f.en("percent");
export function pinta(c, t) {
  const g = p.rango(t, BOMBA, CERO), s = Math.sin(t * 13) * (g > 0 && g < 1 ? 1 : 0), w = Math.sin(t * 5), n = t > CERO - 0.1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [BOMBA, 1.02], [CERO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#bfe9e0", "#b2e0d6", 1800, "#7ab8aa"); gente(c, { ...ABUELO, ropa: "#ffffff", franja: "#dfe8ff" }, { x: 190, suelo: 2090, alto: 960, pose: n ? "jarras" : "piensa", cara: n ? "duda" : "listo", mira: 1, giro: 0.04 * w, t }); e.objeto(c, (c) => { e.caja(c, 330, 1830, 760, 70, 16, "#c98a52"); tira(c, [560, 1500, 700, 1420, 800, 1560], 34, "#6f7690"); c.save(); c.translate(530, 1600); c.scale(1 + 0.1 * s, 1 - 0.12 * s); e.caja(c, -130, -170, 260, 400, 60, "#ff7a3d"); e.caja(c, -30, -300 - 60 * s, 60, 150 + 60 * s, 10, "#c5cbdd"); e.caja(c, -110, -330 - 60 * s, 220, 56, 24, "#2b2a45"); ojos(c, 0, 0, 1.25, t, { boca: n ? "mal" : g > 0 ? "o" : "feliz", cierra: g > 0 && !n && s > 0.3, cejas: n ? -0.9 : 0.6 }); c.restore(); e.caja(c, 730, 1550, 230, 280, 40, "#f2fbff"); if (n) { const k = p.rango(t, CERO - 0.1, CERO + 0.25); e.bola(c, 845, p.mezcla(1600, 1800, k * k), 20, "#7ddf6a", { grosor: 6 }); } }); if (n) { letrero(c, 540, 870, "0.04%", 230, { fondo: "#1f1b3d", color: "#ff5c6c", k: p.rebota(p.rango(t, CERO - 0.1, CERO + 0.12)), ang: -0.04 + 0.01 * w }); estallido(c, 845, 1800, 200, p.rango(t, CERO + 0.2, CERO + 0.4), "#7ddf6a"); }
  });
}
