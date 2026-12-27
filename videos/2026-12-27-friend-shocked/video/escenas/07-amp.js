// «Sixteen thousandths of an amp is enough. Your toaster uses hundreds of times that.» Una chispita diminuta con pesas de 0.016 A; la tostadora forzuda levanta 7.5 A.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, rayo, torra, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "sixteen@7", AMP = f.en("amp"), PROU = f.en("enough"), TORRA = f.en("toaster"), CENTS = f.en("hundreds");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [AMP, 1.18], [f.en('your') - 0.05, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("your") - 0.05; rayos(c, t, n ? "#ffb05c" : "#c8f0e4", n ? "#ffa648" : "#b8e8d8", 1600); if (!n) { const b = 16 * Math.abs(Math.sin(t * 9)); sombra(c, 540, 1916, 60); rayo(c, 540, 1900 - b, 0.36, t, { boca: "risa", cejas: 0, brazos: [[-260, -420], [260, -420]], mira: w }); c.strokeStyle = "#3a4468"; c.lineWidth = 8; c.beginPath(); c.arc(540, 1770, 230 + 10 * w, 0, 7); c.stroke(); letrero(c, 540, 1430, "0.016 A", 110, { fondo: "#ffe04a", k: entra(t, AMP - 0.2) }); letrero(c, 540, 905, t > PROU - 0.15 ? "that's ENOUGH" : "this much", 112, { fondo: t > PROU - 0.15 ? "#ff3b4e" : "#fff", color: t > PROU - 0.15 ? "#fff" : undefined, k: entra(t, t > PROU - 0.15 ? PROU - 0.15 : f.desde + 0.1), ang: -0.03 }); return; } const u = p.rebota(p.rango(t, TORRA - 0.1, TORRA + 0.3)), y = p.mezcla(1800, 1330, u) + 8 * Math.sin(t * 20); sombra(c, 540, 2046, 330); torra(c, 540, 2040, 1.35, t, { boca: u > 0.6 ? "risa" : "raya", cejas: 0.9, brazos: [[-250, (y - 2040) / 1.35], [250, (y - 2040) / 1.35]] }); e.objeto(c, (c) => { e.caja(c, 60, y - 16, 960, 32, 14, "#c9cfe0"); for (const x of [70, 900]) e.caja(c, x, y - 130, 110, 260, 30, "#5a628a"); }); letrero(c, 540, y - 30, "7.5 A", 120, { fondo: "#ffe04a", k: u }); rayo(c, 180, 2040, 0.2, t, { boca: "o", mira: 0.9 }); letrero(c, 540, 850, "hundreds x more", 108, { k: entra(t, CENTS - 0.15), ang: 0.03 });
  });
}
