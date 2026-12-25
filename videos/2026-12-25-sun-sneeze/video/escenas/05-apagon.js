// «It’s beautiful. Everybody films it. And then, the lights go out.» Tres amigos graban la aurora con el móvil; clac, clac, clac: la ciudad se apaga por filas y quedan los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, TEO, aurora, cosmos, gente, movil, ojos } from "../comun.js";
const f = voz.frase(5);
export const empieza = "it's@5", GRABAN = f.en("films"), LUCES = f.en("lights"), FUERA = f.en("out");
export function pinta(c, t) {
  const ap = (i) => t > LUCES + i * ((FUERA + 0.05 - LUCES) / 5), w = Math.sin(t * 6), oscuro = t > FUERA + 0.05;
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.1], [GRABAN, 1.02], [LUCES, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    cosmos(c, t, "#1a1a48"); aurora(c, t, { a: 1, y: 740 }); for (let i = 0; i < 6; i++) { const h = 420 + ((i * 173) % 260), off = ap(i); e.objeto(c, (c) => e.caja(c, -40 + i * 200, 1700 - h, 180, h + 200, 10, off ? "#1c1a3a" : ["#5a62c4", "#7a5ac0", "#4a7ac8"][i % 3])); c.fillStyle = off ? "#2a2850" : "#ffe98a"; for (let j = 0; j < Math.floor(h / 95); j++) for (let q = 0; q < 2; q++) c.fillRect(-8 + i * 200 + q * 66, 1740 - h + j * 95, 46, 54); } c.fillStyle = oscuro ? "#131230" : "#3c3a72"; c.fillRect(-900, 1700, 2900, 1700); [[TEO, 200], [LOLA, 540], [IRIS, 880]].forEach(([q, x], i) => { if (!oscuro) { const r = gente(c, q, { x, suelo: 2140 - 14 * Math.abs(Math.sin(t * 5 + i)), alto: 780, pose: "quieto", cara: "feliz", miraY: -1, giro: 0.05 * Math.sin(t * 4 + i), t: t + i, manoI: [x - 40, 1560], manoD: [x + 40, 1560] }); movil(c, x, 1490 + 6 * Math.sin(t * 5 + i), 0.36, t, { dentro: (c) => { c.fillStyle = "#1a1a48"; c.fillRect(-130, -270, 260, 540); c.fillStyle = "#5cffb0"; c.fillRect(-130, -140 + 30 * w, 260, 90); c.fillStyle = "#ff6fcf"; c.fillRect(-130, -20 - 30 * w, 260, 80); c.fillStyle = "#ff3b4e"; p.circulo(c, 80, -210, 24); c.fill(); } }); } else ojos(c, x, 1560, 1.2, t + i * 0.3, { boca: null, mira: 0.8 * Math.sin(t * 5 + i * 2) }); });
  });
}
