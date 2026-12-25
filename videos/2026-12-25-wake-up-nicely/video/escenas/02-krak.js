// «And do not use Krakatoa.» Se abre la puerta: un volcán, con ojos de buena persona y un despertador en la mano; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, cuarto, gente, prohibido, reloj, sombra, tiembla, volcan } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", KRAK = f.en("krakatoa");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde - 0.1, KRAK)), [dx, dy] = tiembla(t, KRAK, 0.4, 24), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [KRAK, 1.08], [f.hasta + 0.4, 1.16]])(t) }, () => {
    cuarto(c, t); e.objeto(c, (c) => { e.caja(c, 330, 790, 640, 1110, 20, "#a8703c"); e.caja(c, 370, 830, 560, 1070, 10, "#ffb070"); }); c.save(); c.beginPath(); c.rect(-900, -900, 2900, 3700); c.clip(); sombra(c, 700, 1960, 330 * u); volcan(c, p.mezcla(980, 700, u), 1950 - 14 * Math.abs(w), 1.08, t, { boca: "risa", cejas: -0.2, mira: -0.6, pies: 1, manos: [[-255, -330 + 20 * w], [280, -120]] }); c.restore(); const rx = p.mezcla(980, 700, u) - 275; reloj(c, rx, 1540 - 14 * Math.abs(w) + 20 * w, 96, 7, t, { patas: 1, ang: 0.2 * Math.sin(t * 40) }); sombra(c, 130, 2030, 150); gente(c, IRIS, { x: 130, suelo: 2030, alto: 760, pose: "jarras", cara: t > KRAK - 0.2 ? "susto" : "duda", mira: 0.9, t }); prohibido(c, 700, 1600, 300, t > KRAK + 0.1 ? p.rebota(p.rango(t, KRAK + 0.1, KRAK + 0.3)) : 0);
  });
}
