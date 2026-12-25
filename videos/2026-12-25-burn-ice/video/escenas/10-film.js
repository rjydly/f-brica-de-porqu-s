// «Then cover it with plastic wrap. Yes, the one for the sandwiches.» El rollo, emocionadísimo, cubre la mano; el bocadillo, sin tapar, celoso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bocadillo, fondo, letrero, mano, ojos, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "then@10", FILM = f.en("wrap"), BOCATA = f.en("sandwiches");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.en("cover") - 0.1, FILM + 0.1)), w = Math.sin(t * 6), k = p.rebota(p.rango(t, f.en("yes") - 0.1, f.en("yes") + 0.15));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [FILM, 1], [BOCATA, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffe9a8", "#ffe29a", 1980, "#d9a24c"); mano(c, 380, 1960, 1.2, t, { boca: "feliz", cejas: 0, rojo: 0.4, mira: 0.5 }); const x = p.mezcla(150, 640, u); if (u > 0) { c.fillStyle = "rgba(190,235,255,0.55)"; c.beginPath(); c.moveTo(170, 1590); c.lineTo(x, 1590); c.lineTo(x, 1950); c.lineTo(170, 1950); c.closePath(); c.fill(); c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 9; c.beginPath(); for (let i = 0; i < 4; i++) { const X = 190 + i * 110; if (X + 40 < x) { c.moveTo(X, 1900); c.lineTo(X + 40, 1640); } } c.stroke(); } e.objeto(c, (c) => { tira(c, [x + 40, 1730, x + 150, 1680, x + 150, 1590 + 20 * w], 26, "#4cc3ff"); e.caja(c, x - 20, 1570, 120, 420, 50, "#4cc3ff"); e.pieza(c, (g) => p.ovalo(g, x + 40, 1580, 58, 24), "#fff"); }); ojos(c, x + 40, 1740, 0.95, t, { boca: "risa", mira: -0.5 }); if (t > f.en("yes") - 0.1 && k > 0.02) { c.save(); c.translate(900, 1980); c.scale(k, k); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, -150); g.quadraticCurveTo(-150, -250, 0, -250); g.quadraticCurveTo(150, -250, 150, -150); g.closePath(); }, "#e8b06a"); e.caja(c, -166, -156, 332, 30, 14, "#7ed06a"); e.caja(c, -150, -130, 300, 34, 8, "#ff8f7a"); e.caja(c, -150, -100, 300, 100, 40, "#e8b06a"); }); ojos(c, 0, -190, 0.9, t, { boca: "mal", cejas: 0.8, mira: -0.8 }); c.restore(); } if (t > BOCATA - 0.2) bocadillo(c, 540, 880, "that was mine", 100, p.rebota(p.rango(t, BOCATA - 0.2, BOCATA)), { ang: 0.02, lado: 1 }); else if (t > FILM - 0.1) letrero(c, 540, 870, "me? really?!", 110, { fondo: "#8fdcff", k: p.rebota(p.rango(t, FILM - 0.1, FILM + 0.1)), ang: -0.03 });
  });
}
