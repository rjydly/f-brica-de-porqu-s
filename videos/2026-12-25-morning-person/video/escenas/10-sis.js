// «You wake up at six. It’s dark. Is it morning? Is it night? Nobody knows.» Teo se incorpora con teclas marcadas en la cara; el gallo mira el reloj y se encoge de alas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COR, alarma, gallo, gente, letrero, nit, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", SEIS = f.en("six"), MANANA = f.en("morning"), NOCHE = f.en("night"), SABE = f.en("knows");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde, f.en("wake") + 0.2)), g = t > f.en("nobody") - 0.15, m = t > f.en("is") - 0.1, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [SEIS, 1.02], [MANANA, 1], [NOCHE, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    nit(c, t); const r = gente(c, COR, { x: 330, suelo: p.mezcla(2440, 2330, u), alto: 1000, pose: g ? "quieto" : m ? "piensa" : "quieto", cara: u < 0.6 ? "dormido" : g ? "duda" : "susto", mira: m ? Math.sign(Math.sin((t - f.en("is")) * 4)) * 0.8 : 0.5, giro: 0.4 * (1 - u) + 0.03 * w, t }); const [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x - R * 0.5, y + R * 0.42); c.rotate(-0.1); for (let i = 0; i < 6; i++) { c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 4; c.beginPath(); c.roundRect((i % 3) * 38 - 40, Math.floor(i / 3) * 36 - 20, 32, 30, 7); c.fill(); c.stroke(); } c.restore(); e.objeto(c, (c) => { e.caja(c, -200, 1930, 1500, 60, 14, "#c98a5c"); e.pieza(c, (h) => { h.beginPath(); h.rect(-200, 1980, 1500, 700); }, "#a8613a"); }); alarma(c, 600, 1810, 92, t, { hora: [0, 0.5], boca: g ? "raya" : "o", mira: 0 }); gallo(c, 860, 1935, 1.05, t, { mira: g ? 0 : -0.7, miraY: g ? 0 : 0.6, encoge: g ? p.llega(p.rango(t, f.en("nobody") - 0.15, f.en("nobody") + 0.15)) : 0, cejas: g ? -0.7 : 0.4 }); const S = g ? ["no idea", f.en("nobody") - 0.15, "#fff"] : t > NOCHE - 0.3 ? ["night?", NOCHE - 0.3, "#8f9cf0"] : t > MANANA - 0.3 ? ["morning?", MANANA - 0.3, "#ffd23f"] : ["6:00", SEIS - 0.2, "#fff"]; if (t > S[1]) letrero(c, 540, 870, S[0], 126, { fondo: S[2], k: p.rebota(p.rango(t, S[1], S[1] + 0.2)), ang: -0.03 }); void sombra; void SABE;
  });
}
