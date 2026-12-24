// «So, small favor, any because will do. Big favor, bring a good one.» Dos puertas con cara: la pequeña se abre sola y saluda; la grande, con candado, pide papeles.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, estallido, fondo, gente, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", CHICO = f.en("small"), VALE = f.en("any"), GRANDE = f.en("big"), BUENA = f.en("good");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, VALE - 0.1, VALE + 0.25)), k = t > GRANDE - 0.15 ? p.rebota(p.rango(t, GRANDE - 0.15, GRANDE + 0.08)) : 0, w = Math.sin(t * 6), v = p.suaviza(p.rango(t, GRANDE - 0.4, GRANDE)), b = t > BUENA;
  p.pantalla(c, { x: p.mezcla(400, 560, v), y: p.mezcla(1300, 1130, v), zoom: p.recorrido([[f.desde, 1.34], [VALE, 1.28], [GRANDE, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    fondo(c, "#6fc3b0", "#66b9a6", 1780, "#3f8576"); e.objeto(c, (c) => { e.caja(c, 90, 1390, 270, 400, 12, "#ffe3a8"); c.save(); c.translate(100, 0); c.scale(1 - 0.72 * a, 1); e.caja(c, 0, 1400, 250, 384, 10, "#ff9d4c"); ojos(c, 125, 1530, 0.9, t, { boca: "risa", mira: 0.5 }); e.bola(c, 214, 1640, 17, "#ffe27a", { grosor: 6 }); c.restore(); }); if (k > 0) { c.save(); c.translate(780, 1790); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -250, -1010, 500, 1010, 16, "#5a4a7c"); e.caja(c, -222, -980, 444, 970, 10, "#7566a8"); ojos(c, 0, -760, 1.8, t, { boca: "raya", cejas: 1, mira: -0.7, miraY: 0.6 }); e.caja(c, -70, -440 + 8 * w, 140, 130, 24, "#ffd23c"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 30; c.beginPath(); c.arc(0, -440 + 8 * w, 48, Math.PI, 0); c.stroke(); c.fillStyle = "#1f1b3d"; p.circulo(c, 0, -380 + 8 * w, 17); c.fill(); }); c.restore(); } const x = p.mezcla(500, 450, v); sombra(c, x, 1986, 170); gente(c, TEO, { x, suelo: 1980, alto: 820, pose: "quieto", cara: v > 0.5 ? (b ? "listo" : "susto") : a > 0.5 ? "contento" : "normal", mira: v > 0.5 ? 1 : -1, miraY: v > 0.5 ? -0.6 : 0, giro: 0.05 * w, t }); if (a > 0) letrero(c, 175, 1310, "because...", 58, { fondo: "#fff", color: "#1f1b3d", k: p.rebota(p.rango(t, VALE, VALE + 0.2)), ang: -0.05 + 0.02 * w }); if (b) letrero(c, 780, 1560, "GOOD REASON?", 60, { fondo: "#ff5c6c", color: "#fff", k: p.rebota(p.rango(t, BUENA, BUENA + 0.18)), ang: 0.04 });
  });
}
