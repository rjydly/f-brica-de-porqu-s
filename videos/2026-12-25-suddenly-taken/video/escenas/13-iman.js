// «And there’s something else. When you’re taken, you stop trying so hard. Try that when you’re single.» Pantalla partida: Teo soltero suda con tres ramos; Teo con pareja, en bata y pantuflas, es un imán.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, TEO, corazones, gente, letrero, ojos, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", PILLADO = f.en("taken"), DURO = f.en("hard"), PRUEBA = f.en("single");
const ramo = (c, x, y, s, t) => e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); for (const [q, z] of [[-60, -80], [0, -120], [60, -80], [-28, -40], [32, -40]]) { tira(c, [0, 60, q, z], 12, "#3f9a4f"); e.bola(c, q, z, 40, "#ff3b4e"); } e.pieza(c, (g) => p.poligono(g, [[-80, -10], [80, -10], [16, 130], [-16, 130]]), "#ffd8e6"); c.restore(); });
export function pinta(c, t) {
  const n = t > f.en("try") - 0.25, a = t > PILLADO - 0.4, w = Math.sin(t * 6), bata = { ...TEO, ropa: "#b48bff", franja: null, pantalon: "#8f6be0", zapatos: "#ff8fc0" };
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [PILLADO, 1], [DURO, 1.05], [PRUEBA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!a) { rayos(c, t, "#7d88b0", "#8893bb", 1300); sombra(c, 540, 2016, 200); gente(c, TEO, { x: 540, suelo: 2010, alto: 980, pose: "arriba", cara: "ahogo", mira: 0.5 * w, giro: 0.08 * Math.sin(t * 9), t }); for (const [x, y] of [[260, 1220], [820, 1220]]) ramo(c, x, y + 14 * Math.sin(t * 9 + x), 1, t); for (let i = 0; i < 7; i++) { const q = (t * 1.4 + i / 7) % 1; c.fillStyle = "#7fd6ff"; p.ovalo(c, 540 + (i % 2 ? 1 : -1) * (170 + 130 * q), 1170 - 90 * q + 330 * q * q, 14, 21); c.fill(); } return; }
    rayos(c, t, n ? "#3fbf9a" : "#ff9a5c", n ? "#4bcaa6" : "#ffa76c", 1300); e.objeto(c, (c) => { e.caja(c, 300, 1500, 480, 420, 60, "#e8503a"); e.caja(c, 240, 1660, 110, 290, 40, "#d9402c"); e.caja(c, 730, 1660, 110, 290, 40, "#d9402c"); }); sombra(c, 540, 2016, 260); const r = gente(c, bata, { x: 540, suelo: 2000, alto: 900, pose: "jarras", cara: "listo", mira: 0.5 * Math.sin(t * 2), giro: 0.03 * w, t }); for (const [q, x, m, i] of [[LOLA, 130, 0.9, 0], [IRIS, 950, -0.9, 1]]) { const u = p.llega(p.rango(t, PILLADO + 0.1 + i * 0.2, DURO + i * 0.2)); if (u > 0) gente(c, q, { x: p.mezcla(m > 0 ? -500 : 1580, x, u), suelo: 2050 - 40 * Math.abs(Math.sin(t * 6 + i)), alto: 760, pose: "arriba", cara: "feliz", mira: m, giro: 0.14 * m, t: t + i }); } corazones(c, 540, 1300, t, { n: 9, ancho: 900, alto: 600, tam: 40 }); void r; letrero(c, 540, 830, n ? "Try this single" : "effort: 0%", 118, { fondo: n ? "#1f1b3d" : "#fff", color: n ? "#ffe04a" : "#1f1b3d", k: p.rebota(p.rango(t, n ? f.en("try") - 0.25 : DURO - 0.35, n ? f.en("try") : DURO - 0.1)), ang: -0.03 });
  });
}
