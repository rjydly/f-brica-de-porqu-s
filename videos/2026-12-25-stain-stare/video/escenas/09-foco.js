// «Because in your head, there’s a spotlight. And it’s always on you.» El foco con patas persigue a Bruno por la oficina a oscuras; corre, se para, corre: siempre encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, foco, haz, manchado, oficina, polvo, sombra, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "because@9", FOCO = f.en("spotlight"), SIEMPRE = f.en("always");
export function pinta(c, t) {
  const on = t > FOCO - 0.1, x = p.recorrido([[f.desde, 540], [FOCO + 0.25, 540], [SIEMPRE - 0.2, 850], [SIEMPRE + 0.1, 850], [f.hasta + 0.1, 240]])(t), X = p.recorrido([[f.desde, 540], [FOCO + 0.5, 540], [SIEMPRE + 0.05, 850], [SIEMPRE + 0.35, 850], [f.hasta + 0.3, 260]])(t), v = p.recorrido([[f.desde, 540], [FOCO + 0.25, 540], [SIEMPRE - 0.2, 850], [SIEMPRE + 0.1, 850], [f.hasta + 0.1, 240]])(t + 0.03) - x, w = Math.sin(t * 7), y = p.mezcla(300, 800, p.rebota(p.rango(t, f.desde + 0.1, FOCO - 0.1)));
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.12], [FOCO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    oficina(c, t); c.fillStyle = "rgba(20,16,50,0.72)"; c.fillRect(-1600, -1200, 4800, 4400); if (on) haz(c, X, y + 40, x, 1920, 100, 300, 0.5); sombra(c, x, 1916, 180); if (Math.abs(v) > 0.5) polvo(c, x - Math.sign(v) * 90, 1910, 190, (t * 2.7) % 1, { dir: -Math.sign(v) }); manchado(c, BRUNO, { x, suelo: 1910, alto: 900, pose: Math.abs(v) > 0.5 ? "corre" : "tiembla", ritmo: 1.5, cara: on ? "susto" : "preocupado", mira: Math.abs(v) > 0.5 ? Math.sign(v) : 0, miraY: Math.abs(v) > 0.5 ? 0 : -1, t }, Math.abs(v) > 0.5 ? null : { boca: "risa", saluda: 1 }); foco(c, X, y, 1.05, t, { anda: 1, mira: (x - X) / 200, ang: Math.max(-0.4, Math.min(0.4, (X - x) / 700)) });
  });
}
