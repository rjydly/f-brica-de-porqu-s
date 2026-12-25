// «It comes from a photo. A house made of mud, in California. Everything fell. Except the door frame.» Foto sepia: la casita de barro, contenta; se derrumba; queda el marco, con medalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, letrero, marco, ojos, polvo, temblor, texto, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "it@3", BARRO = f.en("mud"), CAE = f.en("fell"), MARCO = f.en("frame");
export function pinta(c, t) {
  const q = p.rango(t, CAE - 0.25, CAE + 0.25), [a, b] = temblor(t, t > CAE - 0.7 && t < CAE + 0.4 ? 1.4 : 0), w = Math.sin(t * 4), m = p.rebota(p.rango(t, MARCO - 0.1, MARCO + 0.15));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 0.96], [BARRO, 1.05], [CAE, 1.08], [MARCO, 1.16], [f.hasta + 0.4, 1.2]])(t) }, () => {
    c.fillStyle = "#6b4a3a"; c.fillRect(-900, -900, 2900, 3700); c.save(); c.translate(540, 1250); c.rotate(0.012 * w); e.objeto(c, (c) => e.caja(c, -500, -560, 1000, 1160, 10, "#fff6e0")); c.save(); c.beginPath(); c.rect(-456, -516, 912, 960); c.clip(); c.fillStyle = "#e3c79a"; c.fillRect(-500, -560, 1000, 1200); c.fillStyle = "#f0dbb4"; p.circulo(c, 300, -360, 80); c.fill(); c.fillStyle = "#c9a26c"; p.ovalo(c, -200, 260, 420, 200); c.fill(); p.ovalo(c, 330, 280, 380, 170); c.fill(); c.fillStyle = "#b98a54"; c.fillRect(-500, 300, 1000, 400); c.translate(a, b); if (q < 1) e.objeto(c, (c) => { c.save(); c.translate(0, 330); c.scale(1 + 0.2 * q, 1 - 0.85 * q); e.caja(c, -330, -480, 660, 480, 40, "#a8764a"); e.caja(c, -370, -540, 740, 80, 20, "#8a5a34"); for (const s of [-1, 1]) e.caja(c, s * 230 - 50, -330, 100, 110, 8, "#6b4a3a"); c.restore(); }); if (q > 0.3) e.objeto(c, (c) => { for (let i = 0; i < 12; i++) e.caja(c, -400 + i * 66, 330 - 60 - ((i * 37) % 60), 90, 80 + ((i * 37) % 60), 20, i % 2 ? "#a8764a" : "#96663c"); }); marco(c, 0, 336, 0.42, t, { col: "#7a5230", hueco: q > 0.5 ? "#c9a26c" : "#5a3d2c", cejas: 0, boca: "feliz" }); if (q > 0 && q < 1) polvo(c, 0, 300, 420, q, { color: "#d9b98a" }); if (m > 0.02) { c.save(); c.translate(0, 120); c.scale(m, m); tira(c, [-40, -110, 0, 0], 16, "#ff5c5c"); tira(c, [40, -110, 0, 0], 16, "#ff5c5c"); e.objeto(c, (c) => e.bola(c, 0, 30, 58, "#ffd23f")); texto(c, 0, 32, "1", 74, { color: "#1f1b3d", contorno: "#ffd23f" }); c.restore(); } c.restore(); c.restore(); if (t > BARRO - 0.15) letrero(c, 540, 1760, t > CAE ? "lucky frame" : "California, mud house", 84, { fondo: "#fff6e0", k: p.rebota(p.rango(t, BARRO - 0.15, BARRO + 0.05)), ang: -0.02 });
  });
}
