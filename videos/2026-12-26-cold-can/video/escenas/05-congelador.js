// «The freezer? Half an hour, at least. And you'll forget it. Everybody forgets it.» El congelador guarda la lata; pasan hojas de calendario y Teo, de espaldas al asunto, silba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, reloj, TEU, llauna, nevera, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", MITJA = f.en("half"), OBLIDA = f.en("forget"), TOTHOM = f.en("everybody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MITJA, 1.05], [OBLIDA, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; fondo(c, "#d6f0ff", "#c6e6fb", 1960, "#8ab4dc"); sombra(c, 290, 2014, 230); nevera(c, 290, 2010, 0.98, t, { abre: 1, col: "#9fc4f0", boca: n ? "raya" : "feliz", mira: 0.7, cejas: n ? -0.3 : 0, dentro: (c) => { llauna(c, 0, -60, 0.92, t, { frio: n ? 1 : 0, boca: n ? "mal" : "feliz", cejas: n ? -0.8 : 0, mira: 0.8 }); } }); if (!n) { reloj(c, 800, 1560, 210, 0.5 * p.rango(t, f.desde, MITJA + 0.4), t, { boca: "raya" }); letrero(c, 540, 850, "30 min... at least", 100, { fondo: "#ffd23f", k: entra(t, MITJA - 0.1), ang: -0.03 }); return; } sombra(c, 790, 2060, 170); gente(c, TEU, { x: 790 + 20 * Math.sin(t * 3), suelo: 2054 - 20 * Math.abs(Math.sin(t * 6)), alto: 1000, pose: "jarras", cara: "contento", mira: 0.8, giro: 0.08 * Math.sin(t * 3), t }); const D = ["MON", "TUE", "WED", "THU", "FRI"]; for (let i = 0; i < 5; i++) { const q = p.rango(t, f.en("and") + i * 0.3, f.en("and") + i * 0.3 + 0.9); if (q > 0 && q < 1) { c.save(); c.translate(200 + 700 * q, 1150 - 120 * Math.sin(q * 3.1)); c.rotate(q * 2 - 0.5); e.objeto(c, (c) => { e.caja(c, -80, -90, 160, 180, 12, "#fff"); e.caja(c, -80, -90, 160, 50, 12, "#ff4f5c"); }); texto(c, 0, 20, D[i], 66); c.restore(); } } letrero(c, 540, 850, t > TOTHOM - 0.1 ? "everybody." : "forgotten", 134, { fondo: t > TOTHOM - 0.1 ? "#fff" : "#ff9cc0", k: entra(t, t > TOTHOM - 0.1 ? TOTHOM - 0.1 : OBLIDA - 0.15), ang: 0.03 });
  });
}
