// «And once through your own skull. And bones love low notes.» El corte de la cabeza: el hueso vibra y las notas graves pasan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, crani, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", CRANI = f.en("skull"), OSSOS = f.en("bones"), GREUS = f.en("low");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OSSOS, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > OSSOS - 0.1; fondo(c, n ? "#5a3f86" : "#4a43a0", n ? "#543a7e" : "#453e98"); const s = 1.1 + 0.02 * Math.sin(t * 34) * (n ? 1 : 0.4); crani(c, 500, 1620, s, t); for (let i = 0; i < 4; i++) { const q = (t * 0.9 + i / 4) % 1; c.globalAlpha = Math.sin(q * 3.14); c.strokeStyle = "#ffd23f"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); for (let k = 0; k <= 10; k++) { const X = 690 - 260 * q - k * 5, Y = 1500 + (k - 5) * 17; c.lineTo(X + 12 * Math.sin(k * 1.3 + t * 8), Y); } c.stroke(); } c.globalAlpha = 1; if (n) for (let i = 0; i < 5; i++) { const q = (t * 0.45 + i / 5) % 1, X = 130 + i * 205; c.globalAlpha = Math.sin(q * 3.14); c.save(); c.translate(X, 2080 - 240 * q); c.rotate(0.2 * Math.sin(t * 3 + i)); e.objeto(c, (c) => { e.bola(c, 0, 0, 34, "#ff8f3f"); e.caja(c, 22, -120, 16, 124, 6, "#ff8f3f"); e.caja(c, 22, -120, 60, 30, 8, "#ff8f3f"); }); c.restore(); c.globalAlpha = 1; } letrero(c, 540, 850, n ? "bones LOVE bass" : "2: your SKULL", n ? 112 : 130, { fondo: n ? "#ff8f3f" : "#ffd23f", k: entra(t, n ? GREUS - 0.35 : CRANI - 0.2), ang: -0.03 });
  });
}
