// «And your friend, who's been awake this whole time, answers. K.» Iris, en la cama con ojeras, contesta una sola letra: K.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, rayos, entra, movil, cama, texto, letrero, IRIS } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", AMIGA = f.en("friend"), DESPERTA = f.en("awake"), K = f.en("k");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DESPERTA, 1.06], [K, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4f568a", "#474e80", 1880, "#33386a"); const n = t > K - 0.1; if (!n) { cama(c, { ...IRIS, ropa: "#ffd23f" }, t, { y: -40, cara: "enfado", op: { mira: 0.3 * w, ojeras: true } }); for (const [q, d] of [[270, -0.3], [810, 0.3]]) texto(c, q, 1180 + 20 * w * (d > 0 ? 1 : -1), "?", 150, { color: "#ffe08a", ang: d }); letrero(c, 540, 850, t > DESPERTA - 0.4 ? "STILL awake" : "meanwhile...", 122, { fondo: t > DESPERTA - 0.4 ? "#ffd23f" : "#fff", k: entra(t, t > DESPERTA - 0.4 ? DESPERTA - 0.4 : f.desde + 0.1), ang: -0.03 }); return; } const k = p.rebota(p.rango(t, K - 0.1, K + 0.12)); rayos(c, t, "#4f8cff", "#4480f4", 1560); c.save(); c.translate(540, 1540); c.scale(k, k); movil(c, 0, 0, 1.8, t, { ang: 0.03 * w, dentro: (c) => { c.fillStyle = "#cfe6ff"; c.fillRect(-140, -250, 280, 520); c.fillStyle = "#4f8cff"; c.beginPath(); c.roundRect(-60, -200, 170, 84, 28); c.fill(); texto(c, 25, -158, "home", 50, { color: "#fff" }); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-110, -80, 130, 130, 34); c.fill(); texto(c, -45, -16, "k.", 92); ojos(c, 0, 150, 0.9, t, { boca: "raya" }); } }); c.restore();
  });
}
