// «Scientists gave people ten cookies. Then they took eight away.» Una científica pone el bote; una mano enorme con bata baja y se lleva ocho a puñados; quedan dos, temblando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bote, estallido, galleta, gente, rayos, sombra, texto, tiembla } from "../comun.js";
import { SITIOS } from "./08-galletas.js";
const f = voz.frase(9);
export const empieza = "scientists@9", DIEZ = f.en("ten"), QUITA = f.en("took"), OCHO = f.en("eight");
export function pinta(c, t) {
  const T = [QUITA - 0.05, OCHO + 0.1], ida = (i) => p.rango(t, T[i] - 0.25, T[i]), vuelta = (i) => p.rango(t, T[i], T[i] + 0.35), n = t < T[0] ? 10 : t < T[1] ? 6 : 2, my = t < T[0] + 0.17 ? p.mezcla(300, 1250, p.suaviza(ida(0))) - 1000 * vuelta(0) : p.mezcla(300, 1360, p.suaviza(ida(1))) - 1300 * vuelta(1), [a, b] = tiembla(t, OCHO + 0.1, 0.3, 20), w = Math.sin(t * 8), quedan = n === 2;
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1.02], [DIEZ, 1.06], [QUITA, 1], [OCHO, 1.04], [f.hasta + 0.5, 1.18]])(t) }, () => {
    rayos(c, t, "#5fb8d9", "#6cc3e2"); c.fillStyle = "#3f93b4"; c.fillRect(-900, 1800, 2900, 1400); if (t < QUITA) { const u = p.suaviza(p.rango(t, QUITA - 0.4, QUITA)); sombra(c, 170 - 500 * u, 1890, 150); const r = gente(c, { ...NORA, ropa: "#ffffff", franja: "#dfe4f2", gafas: true }, { x: 170 - 500 * u, suelo: 1886, alto: 900, pose: "quieto", cara: "contento", mira: 1, giro: 0.05 * w, t, manoD: [330 - 500 * u, 1450] }); } sombra(c, 600, 1846, 310); bote(c, 600, 1840, 1.16, (c) => e.objeto(c, (c) => SITIOS.slice(0, n).forEach(([x, y], i) => galleta(c, x, y - (quedan ? 0 : 14 * Math.abs(Math.sin(t * 7 + i * 1.7))) , 72, t, { i, cara: quedan ? "o" : t > QUITA - 0.4 ? "o" : "risa", miraY: t > QUITA - 0.4 ? -1 : 0, ang: quedan ? 0.06 * Math.sin(t * 44 + i) : 0.12 * Math.sin(t * 7 + i) }))), { tapa: 0 });
    if (t > QUITA - 0.35) e.objeto(c, (c) => { c.save(); c.translate(600, my); const cog = t > T[0] && t < T[0] + 0.35 || t > T[1]; if (cog) for (let i = 0; i < 4; i++) galleta(c, -120 + i * 80, 130 + (i % 2) * 44, 66, t, { i, cara: "o", ang: 0.3 * Math.sin(t * 20 + i) }); e.caja(c, -140, -1300, 280, 1180, 40, "#ffffff"); e.caja(c, -156, -160, 312, 90, 30, "#dfe4f2"); e.caja(c, -130, -90, 260, 200, 70, "#ffd2b0"); for (let i = 0; i < 4; i++) e.caja(c, -132 + i * 68, 60, 60, cog ? 110 : 160, 28, "#ffd2b0"); c.restore(); }); if (t > DIEZ - 0.05) texto(c, 600, 720, quedan ? "2" : n === 6 ? "6" : "10", 230, { color: quedan ? "#ff5c6c" : "#fff", contorno: quedan ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, DIEZ - 0.05, DIEZ + 0.12)) * (1 + 0.25 * p.latido(t, T[1] + 0.05, 0.2)) });
  });
}
