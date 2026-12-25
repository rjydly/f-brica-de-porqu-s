// «I know. Your grandma told you. Your teacher told you. It’s an old story.» La abuela y el profesor señalan el marco, muy seguros; telarañas de vieja historia.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, SAMIR, bocadillo, casa, gente, marco, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "I@2", AVIA = f.en("grandma"), PROFE = f.en("teacher"), VIEJO = f.en("old");
const ABUELA = { ...ABUELO, pelo: "mono", colorPelo: "#e6e6ee", ropa: "#e86a9a", franja: "#ffd8e6", pantalon: "#8d74cf" };
export function pinta(c, t) {
  const a = p.llega(p.rango(t, AVIA - 0.35, AVIA)), b = p.llega(p.rango(t, PROFE - 0.35, PROFE)), w = Math.sin(t * 6), v = t > VIEJO - 0.2;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [AVIA, 1.02], [VIEJO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    casa(c, t, { k: 0.15, a: "#cfe3c4", b: "#c4dab8", s: "#8fae7f", lampara: 0, cuadro: 0 }); marco(c, 540, 1910, 1.02, t, { boca: "feliz", cejas: 0, mira: 0.7 * Math.sin(t * 2), cierra: v && Math.sin(t * 5) > 0.6 ? 1 : 0 }); if (a > 0) { const x = p.mezcla(-300, 190, a); sombra(c, x, 1996, 150); gente(c, ABUELA, { x, suelo: 1990, alto: 800, pose: "senala", cara: "feliz", mira: 0.9, giro: 0.04 * w, t }); } if (b > 0) { const x = p.mezcla(1400, 890, b); sombra(c, x, 1996, 160); gente(c, { ...SAMIR, gafas: true, ropa: "#c98a52", franja: "#a8703c" }, { x, suelo: 1990, alto: 860, pose: "senala", cara: "contento", mira: -0.9, giro: 0.04 * w, t }); } if (a > 0.8 && !v) bocadillo(c, 300, 800, "Doorway!", 84, p.rebota(p.rango(t, AVIA - 0.05, AVIA + 0.15)), { lado: -1 }); if (b > 0.8 && !v) bocadillo(c, 790, 870, "Doorway!", 84, p.rebota(p.rango(t, PROFE - 0.05, PROFE + 0.15)), { lado: 1 }); if (v) { c.strokeStyle = "#fff"; c.lineWidth = 6; const k = p.rango(t, VIEJO - 0.2, VIEJO + 0.2); for (const [X, d] of [[268, 1], [812, -1]]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(X, 940); c.lineTo(X + d * 200 * k * Math.cos(i * 0.5), 940 + 200 * k * Math.sin(i * 0.5)); c.stroke(); c.beginPath(); c.arc(X, 940, 45 + 45 * i * k, d > 0 ? 0 : Math.PI / 2, d > 0 ? Math.PI / 2 : Math.PI); c.stroke(); } }
  });
}
