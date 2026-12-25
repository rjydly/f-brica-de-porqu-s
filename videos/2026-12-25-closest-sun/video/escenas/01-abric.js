// «On January second, you’ll be closer to the Sun than any other day of the year. Bring a coat.» El Sol, enorme, se acerca y saluda; Lola tiembla con un carámbano en la nariz; le cae un abrigo encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, abrigada, estallido, gente, invierno, letrero, nieve, sol, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CERCA = f.en("closer"), SOL = f.en("sun"), ABRIGO = f.en("coat");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, 0, SOL)), n = t > ABRIGO - 0.1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[0, 1.1], [CERCA, 1], [ABRIGO, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    invierno(c, t); sol(c, p.mezcla(830, 760, u), p.mezcla(1130, 1120, u), p.mezcla(170, 290, u), t, { mira: -0.6, miraY: 0.4, brazoI: [-1.25, 0.5 + 0.16 * Math.sin(t * 9)], brazoD: [1.3, 0.6] }); sombra(c, 300, 1996, 180); const r = gente(c, n ? { ...LOLA, ropa: "#2f6fe0", franja: "#5a92f5" } : LOLA, { x: 300 + 5 * Math.sin(t * 42), suelo: 1990, alto: 840, pose: "tiembla", cara: n ? "contento" : "ahogo", mira: 0.7, miraY: -0.3, t }); if (n) abrigada(c, r, t); else { const [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => e.pieza(c, (g) => p.poligono(g, [[x - R * 0.02, y + R * 0.26], [x + R * 0.24, y + R * 0.26], [x + R * 0.12, y + R * 0.66]]), "#c9f0ff")); } estallido(c, 300, 1500, 420, p.rango(t, ABRIGO - 0.12, ABRIGO + 0.12), "#fff"); nieve(c, t); void w; if (t > f.en("january") - 0.2) letrero(c, 330, 850, "JAN 2", 130, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, f.en("january") - 0.2, f.en("january") + 0.05)), ang: -0.05 });
  });
}
