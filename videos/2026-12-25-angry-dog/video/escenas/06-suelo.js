// «Look at the floor. Like when the teacher asks for a volunteer.» Bruno estudia una baldosa; cambio a clase: el perro, de profesor con gafas y puntero, busca voluntario; todos miran al suelo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, TEO, bocadillo, calle, fondo, gente, perro, sombra, flecha } from "../comun.js";
const f = voz.frase(6);
export const empieza = "look@6", SUELO = f.en("floor"), PROFE = f.en("teacher"), VOL = f.en("volunteer");
export function pinta(c, t) {
  const n = t > PROFE - 0.4, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [SUELO, 1.02], [PROFE, 1.05], [f.hasta + 0.4, 1]])(t) }, () => {
    if (!n) { calle(c, t); sombra(c, 540, 2006, 190); gente(c, BRUNO, { x: 540, suelo: 2000, alto: 1060, pose: "quieto", cara: "normal", mira: 0.3 * w, miraY: 1, giro: 0.02 * w, t }); flecha(c, 860, 1500 + 30 * w, 320, Math.PI / 2, "#ffe04a", { ancho: 54, k: p.rebota(p.rango(t, SUELO - 0.2, SUELO)) }); return; }
    fondo(c, "#ffe3a8", "#ffdb94", 1900, "#c98a52"); e.objeto(c, (c) => e.caja(c, 90, 720, 900, 440, 16, "#8a5a34")); c.fillStyle = "#2f6b52"; c.fillRect(118, 748, 844, 384); perro(c, 420, 1610, 0.92, t, { cara: "feliz", boca: null }); e.objeto(c, (c) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; for (const q of [604, 706]) { p.circulo(c, q, 1106, 50); c.stroke(); } e.caja(c, 90, 1600, 900, 50, 10, "#a8703c"); e.caja(c, 130, 1640, 820, 130, 10, "#c98a52"); }); if (t > VOL - 0.35) bocadillo(c, 380, 850, "Volunteer?", 96, p.rebota(p.rango(t, VOL - 0.35, VOL - 0.15)), { lado: 1 }); [[TEO, 190], [BRUNO, 540], [IRIS, 890]].forEach(([q, x], i) => { gente(c, q, { x, suelo: 2300, alto: 760, pose: i === 1 ? "cuello" : "quieto", cara: i === 1 ? "preocupado" : "normal", mira: [0.6, 0, -0.6][i], miraY: 1, giro: 0.03 * Math.sin(t * 4 + i), t: t + i }); });
  });
}
