// «Check whatever points at the bed, or the shower. The clock. The smoke detector. The charger nobody asked for.» Reloj, detector de humo y cargador, iluminados uno a uno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, pis, rellotge, lluor, fosc, detector, carregador, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "check@6", LLIT = f.en("bed"), RELL = f.en("clock"), DET = f.en("smoke"), CARR = f.en("charger");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [RELL, 1.04], [CARR, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const i = t > f.en("the", 5) - 0.05 ? 3 : t > DET - 0.25 ? 2 : t > RELL - 0.25 ? 1 : 0, T = [f.desde + 0.1, RELL - 0.2, DET - 0.2, CARR - 0.3][i]; if (!i) { pis(c, t); fosc(c, p.mezcla(560, 920, p.suaviza(p.rango(t, f.desde + 0.2, LLIT))), 1560, 290); letrero(c, 540, 850, t > LLIT - 0.15 ? "bed? shower?" : "what's aimed at...", t > LLIT - 0.15 ? 120 : 104, { fondo: "#fff", k: entra(t, t > LLIT - 0.15 ? LLIT - 0.1 : T), ang: -0.03 }); return; } c.fillStyle = "#e9cda6"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#e0c196"; for (let k = 0; k < 9; k++) c.fillRect(k * 170, -900, 80, 3800); const b = 0.9 + 0.1 * entra(t, T); c.save(); c.translate(540, 1500); c.scale(b, b); c.rotate(0.02 * w); if (i === 1) rellotge(c, 0, 150, 1.8, t, 0); else if (i === 2) detector(c, 0, 0, 1.7); else carregador(c, 0, 0, 1.3); c.restore(); fosc(c, 540 + 30 * w, 1500, 430, 0.7); const [X, Y] = [[], [752, 1500], [693, 1592], [540, 1430]][i]; lluor(c, X, Y, 0.5 * entra(t, T + 0.15), t); letrero(c, 540, 850, ["", "the clock", "smoke detector", "that charger"][i], i === 2 ? 108 : 130, { fondo: "#ffd23f", k: entra(t, T), ang: i % 2 ? 0.03 : -0.03 });
  });
}
