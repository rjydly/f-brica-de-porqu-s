// «Step five. Tell everybody. If you wake up at five and tell nobody, it doesn’t count.» Teo, con megáfono, en el ascensor; los vecinos, aplastados contra la pared.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, COR, LOLA, fondo, gente, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(7);
export const empieza = "step@7", TODOS = f.en("everybody"), NADIE = f.en("nobody"), CUENTA = f.en("count");
export function pinta(c, t) {
  const g = t > TODOS - 0.2, w = Math.sin(t * 22) * (g ? 1 : 0);
  p.pantalla(c, { x: 540 + 3 * w, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [TODOS, 1], [NADIE, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#c9d2e6", "#bcc7de", 1940, "#7a86a8"); e.objeto(c, (c) => { e.caja(c, 30, 1010, 1020, 960, 16, "#a4b0cc"); e.caja(c, 60, 1040, 960, 930, 8, "#e0e7f5"); e.caja(c, 960, 1360, 50, 190, 14, "#8a94ab"); }); [[ABUELO, 730, 780], [LOLA, 900, 860]].forEach(([Q, x, h], i) => { sombra(c, x, 1996, 120); gente(c, Q, { x: x + (g ? 5 * Math.sin(t * 30 + i) : 0), suelo: 1990, alto: h, pose: g ? "cabeza" : "quieto", cara: g ? "dolor" : "normal", mira: g ? 0 : -0.6, giro: g ? 0.1 : 0, t }); }); sombra(c, 270, 2036, 170); const r = gente(c, COR, { x: 270, suelo: 2030, alto: 940, pose: "quieto", cara: "feliz", mira: 0.8, giro: 0.04 * Math.sin(t * 5), t, ...(g ? { manoD: [430, 1560] } : {}) }); if (g) { const [a, b] = r.manoD; e.objeto(c, (c) => { e.pieza(c, (h) => p.poligono(h, [[a - 20, b - 70], [a + 150, b - 160], [a + 150, b + 50], [a - 20, b - 20]]), "#ff5c5c"); e.pieza(c, (h) => p.ovalo(h, a + 152, b - 55, 34, 108), "#fff"); }); c.strokeStyle = "#ffb52e"; c.lineWidth = 15; c.lineCap = "round"; for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(a + 150, b - 55, 110 + 200 * q, -0.6, 0.6); c.stroke(); } c.globalAlpha = 1; } letrero(c, 540, 870, t > CUENTA - 0.3 ? "it counts!" : g ? "I WOKE UP AT 5!" : "step 5", g && t < CUENTA - 0.3 ? 104 : 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > CUENTA - 0.3 ? CUENTA - 0.3 : g ? TODOS - 0.2 : f.desde, (t > CUENTA - 0.3 ? CUENTA - 0.3 : g ? TODOS - 0.2 : f.desde) + 0.2)), ang: 0.012 * w }); void tira;
  });
}
