// «You think all she hears is the no. But she also thinks about why. You’re tired. You’re busy. You’re you.» Un NO enorme; las razones entran, lo empujan y se queda pequeño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIJ, gente, letrero, no, ojos, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "you@7", NO_ = f.en("no"), PORQUE = f.en("why"), CANSADA = f.en("tired"), OCUPADA = f.en("busy"), TU = f.en("you're", 3);
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PORQUE - 0.3, CANSADA)), k = (T) => (t > T - 0.2 ? p.rebota(p.rango(t, T - 0.2, T)) : 0), w = Math.sin(t * 5), a = k(CANSADA), b = k(OCUPADA), d = k(TU + 0.2);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NO_, 1.02], [CANSADA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, u > 0.5 ? "#c6efe0" : "#ffc2c2", u > 0.5 ? "#b9e7d6" : "#ffb4b4", 1550); const S = p.mezcla(2.5 + 0.08 * w, 0.8, u); no(c, p.mezcla(540, 170, u), p.mezcla(2000, 2030, u), S, t, { boca: u > 0.5 ? "mal" : "risa", cejas: u > 0.5 ? -0.8 : 0.9, mira: u > 0.5 ? 0.8 : 0, ang: 0.02 * w }); if (a > 0.02) { const y = 1430 + 8 * w; e.objeto(c, (c) => { e.caja(c, 90, y - 130, 440, 230, 80, "#8f9cf0"); }); ojos(c, 310, y - 40, 1.6 * a, t, { boca: "o", cierra: 1 }); texto(c, 450, y - 170 - 10 * w, "z z", 90, { color: "#1f1b3d" }); } if (b > 0.02) { c.save(); c.translate(800, 1420); c.scale(b, b); e.objeto(c, (c) => { e.caja(c, -160, -180, 320, 330, 30, "#fff"); e.caja(c, -160, -180, 320, 80, 30, "#ff5c5c"); }); for (let i = 0; i < 12; i++) { c.fillStyle = i % 5 === 3 ? "#e6eaf5" : "#ffb52e"; c.beginPath(); c.roundRect(-138 + (i % 4) * 72, -84 + Math.floor(i / 4) * 74, 60, 60, 10); c.fill(); } ojos(c, 0, 30, 1.4, t, { boca: "raya", cejas: -0.5 }); c.restore(); } if (d > 0.02) { sombra(c, 640, 2070, 160); gente(c, PIJ, { x: 640, suelo: 2064, alto: 540 * d, pose: "saluda", cara: "feliz", mira: 0, giro: 0.05 * w, t }); c.fillStyle = "#ff5c8a"; for (const q of [-1, 1]) { p.corazon(c, 640 + q * 230, 1720 + 14 * w * q, 90); c.fill(); } } const L = d > 0.5 ? ["you're you", TU, "#ffd23f"] : t > PORQUE - 0.2 ? ["but why?", PORQUE - 0.2, "#fff"] : null; if (L) letrero(c, 540, 870, L[0], 120, { fondo: L[2], k: p.rebota(p.rango(t, L[1], L[1] + 0.25)), ang: -0.03 });
  });
}
