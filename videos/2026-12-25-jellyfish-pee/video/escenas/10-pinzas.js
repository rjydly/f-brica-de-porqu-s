// «Pick off the tentacles with tweezers. Not with your fingers.» Unas pinzas gigantes bajan como una grúa y se llevan el tentáculo; un dedo se acerca: cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, ojos, pierna, pinzas, playa, prohibido, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "pick@10", PINZAS = f.en("tweezers"), DEDOS = f.en("fingers");
export function pinta(c, t) {
  const d = p.suaviza(p.rango(t, f.desde - 0.1, f.desde + 0.6)), cierra = p.rango(t, f.desde + 0.6, f.desde + 0.8), s = p.suaviza(p.rango(t, PINZAS - 0.3, PINZAS + 0.5)), g = p.suaviza(p.rango(t, DEDOS - 0.55, DEDOS - 0.05)), w = Math.sin(t * 7), Y = 1330 - 40 * Math.sin(Math.PI * s), X = p.mezcla(p.mezcla(1500, 500, d), 890, s);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [PINZAS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    playa(c, t); pierna(c, t, { x: 500, tenta: s > 0 ? 0 : 1, roja: 1 - 0.4 * s }); if (s > 0) for (const [q, W] of [["#1f1b3d", 70], ["#ff8fc7", 48]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(X, Y - 10); for (let j = 1; j < 9; j++) c.lineTo(X + 50 * Math.sin(t * 9 + j * 0.9) * (j / 8), Y + j * 66); c.stroke(); } if (s > 0) ojos(c, X, Y + 80, 0.6, t, { boca: "o", cejas: -1 }); pinzas(c, X, Y + 10, 0.92, t, { abre: 1 - 0.9 * cierra, boca: s > 0 ? "risa" : "raya" }); if (g > 0) { e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(-300, 210, g), 1660 + 10 * w); c.rotate(-0.12); e.caja(c, -520, -70, 440, 210, 60, "#ff7a3d"); e.caja(c, -160, -80, 230, 220, 80, "#ffd2b0"); e.caja(c, 0, -74, 250, 84, 42, "#ffd2b0"); ojos(c, 130, -60, 0.5, t, { boca: null, mira: 1 }); c.restore(); }); prohibido(c, 250, 1660, 210, t > DEDOS - 0.05 ? p.rebota(p.rango(t, DEDOS - 0.05, DEDOS + 0.12)) : 0); }
  });
}
