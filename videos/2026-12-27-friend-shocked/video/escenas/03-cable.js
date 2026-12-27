// «Because it doesn't see two people. It sees one long cable.» Teo y Lola se cogen de la mano y, ¡zas!, son un único cable largo con dos caras.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, rayos, entra, LOL, TEU, clavilla, enxampat, sombra, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "because@3", DOS = f.en("two"), UN = f.en("one");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DOS, 1.04], [UN, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > UN - 0.05; rayos(c, t * 1.4, n ? "#8a7ae0" : "#8fdcff", n ? "#7d6cd8" : "#7fd2fa", 1500); if (!n) { sombra(c, 320, 2036, 170); sombra(c, 760, 2036, 170); enxampat(c, t, TEU, { x: 760, suelo: 2030, alto: 960, manoI: [545, 1640], manoD: [930, 1480] }); gente(c, LOL, { x: 330, suelo: 2030, alto: 960, pose: "quieto", cara: "preocupado", mira: 0.7, giro: 0.04 * w, t, manoD: [545, 1640], manoI: [190, 1560 + 30 * w] }); letrero(c, 540, 850, "2 people?", 140, { k: entra(t, DOS - 0.1), ang: 0.03 }); return; } const Y = (x) => 1620 + 110 * Math.sin(x / 190 + t * 5); for (const [col, W] of [["#1f1b3d", 190], ["#ff8a3c", 166], ["rgba(255,255,255,0.3)", 26]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); for (let x = -300; x <= 900; x += 20) c.lineTo(x, Y(x) - (W === 26 ? 44 : 0)); c.stroke(); } clavilla(c, 930, Y(900), 1.5, 0.3 * Math.cos(900 / 190 + t * 5)); ojos(c, 250, Y(250), 1.4, t, { boca: "o", cejas: -0.7, mira: 0.7 }); ojos(c, 620, Y(620), 1.4, t, { boca: "mal", cejas: -0.7, mira: -0.7 }); for (let i = 0; i < 3; i++) { const X = ((t * 900 + i * 420) % 1300) - 200; e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[X - 20, Y(X) - 210], [X + 50, Y(X) - 210], [X + 14, Y(X) - 140], [X + 60, Y(X) - 140], [X - 40, Y(X) - 40], [X - 10, Y(X) - 110], [X - 60, Y(X) - 110]], 6), "#ffe04a")); } letrero(c, 540, 850, "1 long cable", 140, { fondo: "#ff8a3c", k: entra(t, UN), ang: -0.03 });
  });
}
