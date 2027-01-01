// «And at the movies. Enjoy the movie. You too. He works there. He's seen it forty times.» El chico de las entradas, con ojeras: la ha visto cuarenta veces.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, texto, letrero, TEO, BRUNO } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", CINE = f.en("movies"), TU = f.en("you"), QUAR = f.en("forty");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [QUAR, 1.1], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a1f4e"; c.fillRect(-900, -900, 2900, 3900); const n = t > TU - 0.1, m = t > f.en("he") - 0.05; c.fillStyle = "#7a2540"; for (let i = -1; i < 9; i++) { c.fillRect(i * 160, 1000, 90, 1300); } e.objeto(c, (c) => { e.caja(c, 110, 1010, 860, 120, 30, "#ffd23f"); }); for (let i = 0; i < 14; i++) { c.fillStyle = (i + Math.floor(t * 2)) % 2 ? "#fff" : "#ff8f3f"; p.circulo(c, 150 + i * 60, 1032, 11); c.fill(); } texto(c, 540, 1086, "CINEMA", 74); const h = gente(c, { ...BRUNO, gorro: "gorra", colorGorro: "#e8303e", ropa: "#e8303e", franja: "#ffd23f" }, { x: m ? 540 : 740, suelo: 2110, alto: 900, pose: "quieto", cara: m ? "dormido" : n ? "duda" : "contento", habla: !n && !m, mira: m ? 0 : -0.5, giro: m ? 0.06 * Math.sin(t * 1.6) : 0, t }); if (m) { const [x, y] = h.cabeza, R = h.radio; c.strokeStyle = "rgba(110,70,130,0.75)"; c.lineWidth = R * 0.07; c.lineCap = "round"; for (const q of [-1, 1]) { c.beginPath(); c.arc(x + q * R * 0.36, y + R * 0.12, R * 0.17, 0.4, 2.74); c.stroke(); } } e.objeto(c, (c) => { e.caja(c, 300, 1850, 900, 600, 24, "#b83048"); e.caja(c, 280, 1820, 940, 60, 20, "#ffd23f"); }); if (!m) gente(c, TEO, { x: 210, suelo: 2180, alto: 900, pose: "quieto", cara: n ? "susto" : "feliz", mira: 0.7, t }); if (t > QUAR - 0.2) for (let i = 0; i < 40; i++) { if (t < QUAR - 0.2 + i * 0.02) break; c.fillStyle = "#ffd23f"; c.fillRect(330 + (i % 20) * 34, 1930 + Math.floor(i / 20) * 90, 10, 66); } letrero(c, 540, 850, t > QUAR - 0.2 ? "40 TIMES" : m ? "he WORKS there" : n ? "YOU TOO!" : "the MOVIES", t > QUAR - 0.2 ? 176 : m ? 112 : n ? 180 : 146, { fondo: t > QUAR - 0.2 ? "#ffd23f" : n && !m ? "#ff3b4e" : "#fff", color: n && !m ? "#fff" : undefined, k: entra(t, t > QUAR - 0.2 ? QUAR - 0.15 : m ? f.en("he") : n ? TU - 0.05 : CINE - 0.2), ang: -0.03 });
  });
}
