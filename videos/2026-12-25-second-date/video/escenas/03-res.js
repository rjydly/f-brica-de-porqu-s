// «He talked about nothing. And she’s still texting him.» Samir ante un vaso de agua: nada; el móvil de Nora echa humo de tanto mensaje.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, bar, bocadillo, gente, mesita, movil, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "he@3", NADA = f.en("nothing"), ESCRIBE = f.en("texting");
export function pinta(c, t) {
  const n = t > f.en("and") - 0.1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [NADA, 1.14], [f.en("and"), 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { bar(c, t, { a: "#a7a2b8", b: "#9f9ab0", s: "#7a758c", luces: 0 }); sombra(c, 540, 1966, 170); gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 540, suelo: 1960, alto: 900, pose: "quieto", cara: "normal", mira: 0.3 * Math.sin(t * 2), giro: 0.02 * w, t }); mesita(c, 540, 1740, t, { vela: 0, ancho: 300 }); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[670, 1580], [770, 1580], [756, 1734], [684, 1734]]), "#d6f1ff"); c.fillStyle = "#7cc8f0"; p.poligono(c, [[677, 1640 + 4 * w], [763, 1640 - 4 * w], [755, 1728], [686, 1728]]); c.fill(); }); if (t > NADA - 0.3) bocadillo(c, 800, 900, ["", ".", "..", "..."][Math.floor((t * 3) % 4)] || " ", 130, p.rebota(p.rango(t, NADA - 0.3, NADA)), { lado: -1 }); return; }
    bar(c, t, { a: "#ff9dbf", b: "#ff90b6", s: "#d0608c", luces: 0 }); sombra(c, 300, 1966, 170); gente(c, NORA, { x: 300, suelo: 1960, alto: 900, pose: "boca", cara: "contento", mira: 0.8, giro: 0.04 * w, t }); movil(c, 770, 1400, 1.25, t, { ang: 0.04 + 0.02 * Math.sin(t * 40), dentro: (c) => { c.save(); c.beginPath(); c.rect(-128, -236, 256, 472); c.clip(); const v = (t - f.en("and")) * 330; e.objeto(c, (c) => { for (let i = 0; i < 16; i++) { const y = 170 + i * 92 - v; if (y > -330 && y < 260) e.caja(c, i % 3 === 1 ? -110 : -40, y, i % 3 === 1 ? 110 : 150, 66, 28, i % 3 === 1 ? "#d8d3c6" : "#ff7ab0"); } }); c.restore(); } }); for (let i = 0; i < 5; i++) { const q = (t * 0.9 + i / 5) % 1; c.fillStyle = `rgba(255,255,255,${0.75 * (1 - q)})`; p.circulo(c, 700 + i * 36 + 30 * Math.sin(q * 6 + i), 1050 - 230 * q, 26 + 44 * q); c.fill(); }
  });
}
