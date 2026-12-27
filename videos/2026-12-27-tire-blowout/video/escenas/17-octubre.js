// «Send this to the friend whose dashboard has been screaming since October.» Bruno conduce cantando; el salpicadero, lleno de luces con cara, le grita desde octubre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, entra, alVolante, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIGO = f.en("friend"), GRITA = f.en("screaming"), OCTUBRE = f.en("october");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [AMIGO, 1.05], [GRITA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("dashboard") - 0.1, h = n ? 1 : 0; alVolante(c, { ...BRUNO, ropa: "#8fe05c", franja: "#fff" }, t, { giro: 0.16 * Math.sin(t * 4), cara: t > OCTUBRE ? "duda" : "contento", vx: 1, op: { giro: 0.08 * Math.sin(t * 6), miraY: t > OCTUBRE ? 0.6 : 0 } }); if (!n) { for (let i = 0; i < 4; i++) { const q = (t * 0.7 + i / 4) % 1; e.objeto(c, (c) => { const X = 200 + i * 220 + 40 * Math.sin(q * 6), Y = 1350 - 330 * q; tira(c, [X + 24, Y, X + 24, Y - 90, X + 70, Y - 70], 12, "#ff5c5c"); e.bola(c, X, Y, 28, "#ff5c5c"); }); } letrero(c, 540, 850, "la la laaa", 124, { fondo: "#8fdcff", k: entra(t, AMIGO), ang: 0.03 }); return; } const L = [["#ff3b4e", "!"], ["#ffb52e", "(!)"], ["#ff3b4e", "OIL"], ["#ffb52e", "TIRE"]]; L.forEach(([col, s], i) => { const a = Math.sin(t * 14 + i * 1.6) > -0.3, X = 165 + i * 250, Y = 1880 + (i % 2) * 100 + (a ? -16 : 0), k = entra(t, f.en("dashboard") + i * 0.08); c.save(); c.translate(X, Y); c.scale(k, k); if (a) { c.fillStyle = "rgba(255,120,60,0.3)"; p.circulo(c, 0, 0, 170); c.fill(); } e.objeto(c, (c) => e.bola(c, 0, 0, 112, a ? col : "#7a3a4a")); ojos(c, 0, -26, 0.85, t, { boca: "o", cejas: 0.9 }); texto(c, 0, 78, s, 48, { color: "#fff" }); c.restore(); }); letrero(c, 540, 850, t > OCTUBRE - 0.2 ? "since OCTOBER" : "HEEEY!!!", t > OCTUBRE - 0.2 ? 116 : 144, { fondo: t > OCTUBRE - 0.2 ? "#ffd23f" : "#ff3b4e", color: t > OCTUBRE - 0.2 ? undefined : "#fff", k: entra(t, t > OCTUBRE - 0.2 ? OCTUBRE - 0.2 : GRITA - 0.15), ang: -0.03 });
  });
}
