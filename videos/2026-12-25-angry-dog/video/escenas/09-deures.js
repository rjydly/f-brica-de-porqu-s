// «Homework works too. Finally, it’s true.» El perro mastica una libreta; en clase, Bruno se lo jura al profesor con la mano en el pecho; en la foto de prueba, el perro con papeles en la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, SAMIR, bocadillo, fondo, gente, perro, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "homework@9", VERDAD = f.en("true"), FIN = f.en("finally");
export function pinta(c, t) {
  const n = t > FIN - 0.15, w = Math.sin(t * 6), m = Math.abs(Math.sin(t * 11));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [FIN, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { rayos(c, t, "#5b6cff", "#6b7bff", 1300); perro(c, 400, 1960, 1.05, t, { cara: "feliz", abre: 0.35 + 0.3 * m, cola: 1 }); e.objeto(c, (c) => { c.save(); c.translate(850, 1590); c.rotate(0.2 + 0.1 * m); e.caja(c, -150, -120, 270, 250, 10, "#fff"); c.restore(); }); texto(c, 865, 1590, "2+2=5", 74, { color: "#ff3b4e", ang: 0.2 + 0.1 * m }); for (let i = 0; i < 9; i++) { const q = (t * 1.2 + i / 9) % 1; c.save(); c.translate(800 + 260 * q * Math.cos(i * 2), 1500 - 320 * q + 420 * q * q); c.rotate(i + t * 5); c.fillStyle = "#fff"; c.fillRect(-20, -14, 40, 28); c.restore(); } return; }
    fondo(c, "#ffe3a8", "#ffdb94", 1850, "#c98a52"); sombra(c, 290, 2016, 170); gente(c, BRUNO, { x: 290, suelo: 2010, alto: 800, pose: "arriba", cara: "feliz", mira: 1, giro: 0.06 * w, t }); sombra(c, 800, 2016, 180); const r = gente(c, { ...SAMIR, gafas: true, ropa: "#c98a52", franja: "#a8703c", pantalon: "#5a3a22" }, { x: 800, suelo: 2010, alto: 980, pose: "quieto", cara: "susto", mira: -1, giro: 0.02 * w, t, manoI: [600, 1620] }); e.objeto(c, (c) => { c.save(); c.translate(r.manoI[0] - 10, r.manoI[1] - 10); c.rotate(-0.1 + 0.03 * w); e.pieza(c, (g) => p.poligono(g, [[-110, -140], [110, -140], [110, 20], [70, 60], [90, 100], [40, 110], [20, 150], [-30, 110], [-70, 140], [-110, 90]]), "#fff"); c.fillStyle = "#c9c4d6"; for (let i = 0; i < 4; i++) c.fillRect(-84, -104 + i * 40, 150, 10); c.restore(); }); if (t > VERDAD - 0.2) bocadillo(c, 340, 900, "I told you!", 104, p.rebota(p.rango(t, VERDAD - 0.2, VERDAD)), { lado: -1, ang: -0.03 });
  });
}
