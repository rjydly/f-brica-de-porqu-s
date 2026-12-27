// «And check the spare too. It's been alone in the dark since you bought the car.» Se abre el maletero y entra la luz: la rueda de repuesto, pálida y con telarañas, se tapa los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, fondo, entra, goma, sombra, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", REPUESTO = f.en("spare"), OSCURO = f.en("dark"), COCHE = f.en("car");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [REPUESTO, 1.06], [OSCURO, 1.1], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde + 0.05, REPUESTO + 0.25)); fondo(c, "#1b1a33", "#201f3b", 2060, "#14132a"); c.fillStyle = "rgba(255,240,180," + 0.4 * u + ")"; p.poligono(c, [[260, 700], [820, 700], [1100, 2100], [-20, 2100]]); c.fill(); const y = 2000, s = 1.6, n = t < OSCURO; sombra(c, 540, 2016, 330); goma(c, 540 + 5 * Math.sin(t * 24) * u, y, s, t, { col: "#4a4968", llanta: "#e6e2d0", boca: n ? "o" : "mal", cejas: n ? 0.6 : -0.9, mira: 0.3 * w, miraY: -0.7, cierra: t < REPUESTO ? 1 : 0, brazos: [[-250, n && u > 0.6 ? -330 : -100], [250, -100]] }); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 6; const T = (X, Y, a0, L) => { for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a0 + i * 0.42) * L, Y + Math.sin(a0 + i * 0.42) * L); c.stroke(); } for (const k of [0.4, 0.7, 1]) { c.beginPath(); for (let i = 0; i < 4; i++) c.lineTo(X + Math.cos(a0 + i * 0.42) * L * k, Y + Math.sin(a0 + i * 0.42) * L * k); c.stroke(); } }; T(60, 1010, 0.2, 330); T(1020, 1010, 1.7, 330); T(330, 1420, 0.7, 200); e.objeto(c, (c) => { const Y = 1330 + 60 * Math.sin(t * 2); c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(860, 1050); c.lineTo(860, Y); c.stroke(); for (const k of [-1, 1]) for (let j = 0; j < 3; j++) tira(c, [860, Y, 860 + k * 70, Y - 30 + j * 34 + 6 * w], 6, "#8a7ae0"); e.bola(c, 860, Y, 46, "#8a7ae0"); }); ojos(c, 860, 1326 + 60 * Math.sin(t * 2), 0.45, t, {}); letrero(c, 540, 850, t > COCHE - 0.4 ? "what year is it?" : t > OSCURO - 0.1 ? "so lonely" : "hello??", 130, { fondo: t > OSCURO - 0.1 ? "#8fdcff" : "#fff", k: entra(t, t > COCHE - 0.4 ? COCHE - 0.4 : t > OSCURO - 0.1 ? OSCURO - 0.1 : REPUESTO), ang: -0.03 });
  });
}
