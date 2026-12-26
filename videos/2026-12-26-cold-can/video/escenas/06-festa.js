// «And a forgotten can has its own plans for the evening.» La lata olvidada, hinchada y con gorro de fiesta: cuenta atrás y ¡pum!, espuma y confeti.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, llauna, sombra, tiembla, estallido, confeti, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", PLANS = f.en("plans"), NIT = f.en("evening");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [PLANS, 1.12], [NIT, 1], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, NIT - 0.05), n = t > NIT - 0.05, q = p.rango(t, NIT - 0.05, NIT + 0.5), z = tiembla(t, NIT, 0.6, 26); rayos(c, t * 1.5, "#23306a", "#2c3b7c", 1500); c.save(); c.translate(z[0], z[1]); if (!n) { const s = 14 * u; sombra(c, 540, 2006, 260); llauna(c, 540 + s * Math.sin(t * 50), 1996, 1.75, t, { frio: 1, infla: u, boca: "risa", cejas: 0.8, brazos: [[-250, -330 + 20 * w], [250, -330 - 20 * w]] }); e.objeto(c, (c) => { const Y = 1996 - 1.75 * (480 + 40 * u); e.pieza(c, (g) => p.poligonoRedondo(g, [[440 + s * Math.sin(t * 50), Y], [640 + s * Math.sin(t * 50), Y], [540 + s * Math.sin(t * 50), Y - 220]], 14), "#ff9cc0"); e.bola(c, 540 + s * Math.sin(t * 50), Y - 220, 30, "#ffd23f"); }); } else { for (let i = 0; i < 16; i++) { const a = i * 0.393, R = 150 + 620 * p.llega(q); e.objeto(c, (c) => e.bola(c, 540 + Math.cos(a) * R, 1560 + Math.sin(a) * R * 1.1, 150 - 60 * q + 12 * Math.sin(t * 6 + i), i % 2 ? "#fff" : "#dff3ff")); } estallido(c, 540, 1560, 700, q, "#ffd23f"); llauna(c, 540, 1960, 1.5, t, { frio: 1, boca: "feliz", cejas: 0, mira: 0.8 * Math.sin(t * 6) }); confeti(c, t); } c.restore(); letrero(c, 540, 850, n ? "PARTY!" : "I have plans", n ? 160 : 116, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? NIT - 0.05 : PLANS - 0.2), ang: -0.03 });
  });
}
