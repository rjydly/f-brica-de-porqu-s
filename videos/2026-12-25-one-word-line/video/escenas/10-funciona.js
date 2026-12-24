// «And it still worked. More than nine out of ten.» Los pulgares suben igual: nueve; a la fotocopiadora le sale humo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { copiadora, estallido, letrero, rayos, sombra, votos } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", FUNCIONA = f.en("worked"), NUEVE = f.en("nine"), MAS = f.en("more");
export function pinta(c, t) {
  const n = t > MAS - 0.06, w = Math.sin(t * 9), q = Math.min(9, Math.floor(p.rango(t, MAS, MAS + 0.7) * 9.99));
  p.pantalla(c, { x: 540, y: 1130, zoom: n ? p.recorrido([[MAS - 0.06, 1.08], [f.hasta + 0.4, 1]])(t) : p.recorrido([[f.desde, 1], [FUNCIONA, 1.14], [MAS, 1.2]])(t) }, () => {
    if (n) { c.fillStyle = "#2f6f5c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#367a66"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 3700); votos(c, t, 9, MAS - 0.05, { paso: 0.075 }); letrero(c, 540, 800, `${q}+ / 10`, 190, { fondo: "#ff5c6c", color: "#ffffff", k: 1 + 0.16 * p.latido(t, NUEVE + 0.3, 0.25), ang: -0.03 + 0.015 * w }); return; } rayos(c, t, "#7a3fb0", "#8a4cc2", 1400); sombra(c, 540, 1906, 330); copiadora(c, 540 + (t > FUNCIONA ? 6 * Math.sin(t * 60) : 0), 1900, 1.42, t, { boca: "o", cejas: -1, mira: 0.8 * w, humo: 1 }); estallido(c, 540, 1300, 640, p.rango(t, FUNCIONA, FUNCIONA + 0.2), "#ffe27a");
  });
}
