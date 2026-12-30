// «Now wait. After every wave, there's a pause. One second. Maybe two.» La gente se afloja un momento; el reloj cuenta un segundo, dos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dalt, texto, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "now@12", ESPERA = f.en("wait"), PAUSA = f.en("pause"), UN = f.en("second"), DOS = f.en("two");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PAUSA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, PAUSA - 0.5, PAUSA)); dalt(c, t, { d: 138 + 34 * u, ona: 1.4 * (1 - u) }); if (t > PAUSA - 0.2) { const k = entra(t, PAUSA - 0.2); c.save(); c.translate(540, 1560); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -40, -400, 80, 80, 14, "#8d95b3"); e.bola(c, 0, 0, 330, "#fff"); }); c.fillStyle = "#8fe05c"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 280, -1.571, -1.571 + 6.28 * p.rango(t, UN - 0.4, DOS + 0.4)); c.closePath(); c.fill(); texto(c, 0, 14, t > DOS - 0.1 ? "2" : t > UN - 0.4 ? "1" : "0", 330); c.restore(); } const i = t > PAUSA - 0.2 ? 1 : 0; letrero(c, 540, 850, ["now WAIT", "a PAUSE"][i], 156, { fondo: i ? "#8fe05c" : "#fff", k: entra(t, i ? PAUSA - 0.1 : ESPERA - 0.1), ang: i ? 0.03 : -0.03 });
  });
}
