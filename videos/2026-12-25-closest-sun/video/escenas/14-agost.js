// «Send this to the friend who’s cold in August.» Playa a pleno sol: Samir con abrigo, gorro y bufanda; el helado se derrite y el Sol, ofendido, mira la hora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, abrigada, gente, letrero, ojos, sol, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", FRIO = f.en("cold"), AGOSTO = f.en("august");
export function pinta(c, t) {
  const w = Math.sin(t * 6), g = p.rango(t, FRIO, f.hasta + 0.9);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [AGOSTO, 1.06], [f.hasta + 0.6, 1.13]])(t) }, () => {
    c.fillStyle = "#ffb86b"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#2fb5d8"; c.fillRect(-900, 1430, 2900, 400); c.fillStyle = "#fff"; for (let i = 0; i < 10; i++) { p.ovalo(c, ((i * 190 + t * 40) % 1500) - 200, 1480 + (i % 3) * 60, 60, 8); c.fill(); } c.fillStyle = "#ffe0a0"; c.fillRect(-900, 1640, 2900, 1700); sol(c, 800, 1130, 220, t, { boca: "mal", cejas: 0.9, mira: -0.8, miraY: 0.5, brazoI: [-1.15, 0.85], brazoD: [1.15, 0.85] }); sombra(c, 330, 1996, 190); const r = gente(c, { ...SAMIR, ropa: "#2f6fe0", franja: "#5a92f5" }, { x: 330 + 4 * Math.sin(t * 42), suelo: 1990, alto: 880, pose: "tiembla", cara: "ahogo", mira: 0.6, t }); abrigada(c, r, t, { col: "#8d5cf0" }); sombra(c, 820, 1996, 120); e.objeto(c, (c) => { e.pieza(c, (h) => p.poligono(h, [[740, 1800], [900, 1800], [820, 1990]]), "#e0a05c"); e.pieza(c, (h) => p.ovalo(h, 820, 1760 + 30 * g, 100 + 24 * g, 80 - 26 * g), "#ff9fc4"); }); ojos(c, 820, 1760 + 30 * g, 0.75, t, { boca: "mal", cejas: -0.8 }); for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; c.fillStyle = "#ff9fc4"; p.ovalo(c, 750 + i * 66, 1810 + 170 * q, 12, 20); c.globalAlpha = 1 - q * 0.6; c.fill(); c.globalAlpha = 1; } if (t > FRIO - 0.15) letrero(c, 330, 850, "95°F", 130, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, FRIO - 0.15, FRIO + 0.05)), ang: -0.05 });
  });
}
