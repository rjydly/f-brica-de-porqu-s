// «But everyone does. There are fish. There are shells. It’s free.» Tres bañistas llenan cubos de peces y conchas; un cartel de FREE; al fondo, una raya azul que crece.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, LOLA, concha, gente, letrero, pez, playa, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "but@2", PEZ = f.en("fish"), CONCHA = f.en("shells"), GRATIS = f.en("free");
function cubo(c, x, y, s, t, n) { e.objeto(c, (c) => { for (let i = 0; i < 3; i++) if (n > i) (i % 2 ? concha : pez)(c, x - 50 * s + i * 50 * s, y - 210 * s, 0.4 * s, t + i, { ang: -1.2 + i * 0.4 }); e.pieza(c, (g) => p.poligono(g, [[x - 110 * s, y - 190 * s], [x + 110 * s, y - 190 * s], [x + 80 * s, y], [x - 80 * s, y]]), "#ff5c6c"); e.caja(c, x - 125 * s, y - 215 * s, 250 * s, 40 * s, 14 * s, "#ff8f9b"); }); }
export function pinta(c, t) {
  const w = Math.sin(t * 6), G = [[ABUELO, 180, PEZ], [LOLA, 540, CONCHA], [BRUNO, 900, GRATIS]];
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [PEZ, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    playa(c, t, { fuga: 1 - 0.25 * p.rango(t, CONCHA, f.hasta + 0.3), peces: 1 }); G.forEach(([q, x, T], i) => { const k = p.latido(t, T + 0.05, 0.35), y = i === 1 ? 1880 : 2010; sombra(c, x, y + 4, 140); const r = gente(c, q, { x, suelo: y - 40 * k, alto: 680, pose: t > T - 0.1 ? "arriba" : "agachado", cara: t > T - 0.1 ? "feliz" : "contento", mira: i - 1 ? -(i - 1) : 0, giro: 0.05 * Math.sin(t * 6 + i), t: t + i }); if (t > T - 0.1) { const [a, b] = r[i === 2 ? "manoD" : "manoI"]; (i === 1 ? concha : pez)(c, a, b - 60, 0.5, t, { ang: 0.5 * Math.sin(t * 12) }); } cubo(c, x + (i === 2 ? -170 : 170), y + 40, 0.72, t, i + 1); }); if (t > GRATIS - 0.1) letrero(c, 540, 840, "FREE!", 220, { fondo: "#ffe04a", color: "#ff3b4e", k: p.rebota(p.rango(t, GRATIS - 0.1, GRATIS + 0.1)), ang: -0.05 + 0.02 * w });
  });
}
