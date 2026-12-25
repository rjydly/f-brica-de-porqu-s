// «First, walk away from it. It’s not following you. It’s having a bad day too.» Teo cojea hacia la derecha; la serpiente, con tirita y morros, se va hacia la izquierda; se miran de reojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, campo, gente, polvo, serpiente, sombra, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "first@6", ANDA = f.en("walk"), SIGUE = f.en("following"), DIA = f.en("bad");
export function pinta(c, t) {
  const u = p.rango(t, ANDA - 0.2, f.hasta + 0.4), w = Math.sin(t * 7), d = t > DIA - 0.2;
  p.pantalla(c, { x: p.mezcla(560, 420, p.suaviza(p.rango(t, SIGUE, DIA))), y: 1160, zoom: p.recorrido([[f.desde, 1.14], [ANDA, 1], [DIA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    campo(c, t); const x = p.mezcla(600, 860, u); sombra(c, x, 1916, 170); gente(c, TEO, { x, suelo: 1910, alto: 960, pose: "camina", cara: t > SIGUE ? "duda" : "preocupado", mira: t > SIGUE && !d ? -1 : 1, giro: 0.08 * w, t }); serpiente(c, p.mezcla(400, 200, u), 2030, 0.95, t, { mira: -1, boca: "mal", cejas: d ? -0.9 : 0.9, tirita: 1, largo: 480, lengua: 0, miraY: d ? 0.6 : 0 }); if (d) { c.save(); c.translate(p.mezcla(400, 200, u) - 20, 1310 + 8 * w); e.objeto(c, (c) => e.pieza(c, (g) => p.nube(g, 0, 0, 340, 170), "#7a84a8")); c.strokeStyle = "#6cb8ff"; c.lineWidth = 11; c.lineCap = "round"; for (let i = 0; i < 5; i++) { const q = (t * 1.8 + i * 0.23) % 1; c.beginPath(); c.moveTo(-110 + i * 55, 80 + 130 * q); c.lineTo(-116 + i * 55, 112 + 130 * q); c.stroke(); } c.restore(); }
  });
}
