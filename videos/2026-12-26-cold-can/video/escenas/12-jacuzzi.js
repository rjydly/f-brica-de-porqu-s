// «Can in. Two and a half minutes. And keep your hand out. It's colder than it looks.» La lata, en el bol como en un jacuzzi, con gorro de baño; una mano quiere meterse y un cartel la frena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, reloj, llauna, bol, sombra, polvo, letrero, prohibido } from "../comun.js";
const f = voz.frase(12);
export const empieza = "can@12", DOS = f.en("two"), MA = f.en("hand"), FREDA = f.en("colder");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [DOS, 1.02], [MA, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, f.desde - 0.05, f.desde + 0.3)), n = t > f.en("keep") - 0.25, m = p.suaviza(p.rango(t, f.en("keep") - 0.2, MA)), v = p.suaviza(p.rango(t, MA + 0.15, MA + 0.45)); fondo(c, "#c8f0e4", "#b8e8d8", 1960, "#6fc0a8"); sombra(c, 460, 2010, 400); bol(c, 460, 1990, 1.02, t, { sal: 1, dentro: (c) => { llauna(c, 0, -170 - 500 * (1 - u) + 10 * w, 1.05, t, { frio: t > DOS + 0.3 ? 1 : 0, boca: n ? "o" : "risa", cierra: n ? 0 : 1, mira: 0.8, miraY: n ? -0.4 : 0, brazos: [[-250, -170 + 10 * w], [250, -170 - 10 * w]] }); e.objeto(c, (c) => e.pieza(c, (g) => { const Y = -650 - 500 * (1 - u) + 10 * w; g.beginPath(); g.moveTo(-120, Y); g.quadraticCurveTo(-110, Y - 120, 0, Y - 126); g.quadraticCurveTo(110, Y - 120, 120, Y); g.closePath(); }, "#ff9cc0")); } }); if (u >= 1 && t < f.desde + 0.8) for (const q of [-1, 1]) polvo(c, 460 + q * 260, 1620, 160, p.rango(t, f.desde + 0.25, f.desde + 0.8), { dir: q, color: "#8fdcff" }); reloj(c, 930, 1880, 120, 2.5 * p.rango(t, DOS, FIN), t, { boca: "raya" }); if (n) { const X = p.mezcla(1300, 800, m) + 160 * v, Y = p.mezcla(900, 1420, m) - 260 * v + 8 * Math.sin(t * 40) * v; e.objeto(c, (c) => { tira(c, [X + 420, Y - 460, X + 60, Y - 60], 120, "#ff9c4a"); tira(c, [X + 60, Y - 60, X, Y], 90, v > 0.2 ? "#8fc4f0" : "#b97a50"); for (let i = 0; i < 4; i++) tira(c, [X, Y, X - 80 + i * 34, Y + 60 + i * 16], 34, v > 0.2 ? "#8fc4f0" : "#b97a50"); }); prohibido(c, 790, 1330, 150, entra(t, MA + 0.1)); } letrero(c, 540, 850, t > FREDA - 0.2 ? "brrr!" : n ? "hand OUT" : "2 min 30", 140, { fondo: t > FREDA - 0.2 ? "#8fdcff" : n ? "#ff4f5c" : "#ffd23f", color: n && t <= FREDA - 0.2 ? "#fff" : undefined, k: entra(t, t > FREDA - 0.2 ? FREDA - 0.2 : n ? f.en("keep") - 0.2 : DOS - 0.1), ang: -0.03 });
  });
}
