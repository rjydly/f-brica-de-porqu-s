// «Three thousand miles away, on a tiny island, the police chief thought somebody was firing cannons.» El jefe de policía, en una isla de nada, busca el barco con el catalejo; un cangrejo, también.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { POLICIA, bocadillo, gente, gorra, isla, letrero, mar, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "three@5", ISLA = f.en("island"), JEFE = f.en("chief"), CANON = f.en("cannons");
export function pinta(c, t) {
  const m = Math.sin(t * 1.9), w = Math.sin(t * 6), n = t > CANON - 0.3;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [ISLA, 1.03], [JEFE, 1.08], [CANON, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    mar(c, t, { a: "#bfeaff", b: "#ffffff", y: 1640 }); isla(c, 560, 1940, 1.05, t); sombra(c, 440, 1905, 140); const r = gente(c, POLICIA, { x: 440, suelo: 1900, alto: 820, pose: "senala", cara: n ? "enfado" : "duda", mira: -0.8, giro: 0.05 * m, t, manoI: [270, 1420 + 10 * m], manoD: [350, 1450 + 10 * m] }); gorra(c, r); const [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x - R * 0.34, y + R * 0.02); c.rotate(0.08 * m); e.objeto(c, (c) => { e.caja(c, -150, -30, 150, 60, 12, "#c98a3c"); e.caja(c, -250, -40, 120, 80, 14, "#e8b04c"); }); c.fillStyle = "#cfeaff"; p.ovalo(c, -250, 0, 14, 36); c.fill(); c.restore(); e.objeto(c, (c) => { for (const q of [-1, 1]) { for (let i = 0; i < 3; i++) tira(c, [840 + q * 40, 1880, 840 + q * (80 + i * 14), 1870 + i * 14 + 8 * w * q, 840 + q * (90 + i * 16), 1920], 12, "#e8483f"); tira(c, [840 + q * 50, 1860, 840 + q * 100, 1800 + 14 * w * q], 18, "#e8483f"); e.bola(c, 840 + q * 104, 1786 + 14 * w * q, 28, "#e8483f"); } e.pieza(c, (g) => p.ovalo(g, 840, 1880, 76, 46), "#ff5c4f"); }); ojos(c, 840, 1850, 0.5, t, { boca: "o", mira: -0.9 }); if (n) bocadillo(c, 560, 860, "who's shooting?!", 92, p.rebota(p.rango(t, CANON - 0.3, CANON - 0.05)), { ang: -0.02 }); else if (t < JEFE) letrero(c, 540, 860, "3,000 miles away", 100, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.desde + 0.2, f.desde + 0.45)), ang: -0.03 });
  });
}
