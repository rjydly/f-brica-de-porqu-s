// «Yes, twenty. That’s a whole episode of something, standing at the sink.» Bruno, con la mano bajo el grifo, ve una serie en la puerta de la nevera; come palomitas con la otra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, gente, grifo, letrero, llama, ojos, pila, texto } from "../comun.js";
import { azulejos } from "./06-aixeta.js";
const f = voz.frase(8);
export const empieza = "yes@8", EPISODIO = f.en("episode"), PIE = f.en("standing");
export function pinta(c, t) {
  const w = Math.sin(t * 5), g = t > PIE - 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [EPISODIO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    azulejos(c, "#ffe6cc"); e.objeto(c, (c) => { e.caja(c, 560, 1000, 460, 340, 26, "#2b2a45"); e.caja(c, 584, 1024, 412, 292, 12, "#8f7ae0"); }); c.save(); c.beginPath(); c.rect(588, 1028, 404, 284); c.clip(); c.fillStyle = "#a48ff0"; p.circulo(c, 790, 1150, 190); c.fill(); llama(c, 700 + 14 * w, 1290, 170, t, { boca: "feliz", mira: 0.8, cejas: 0 }); e.objeto(c, (c) => e.caja(c, 830 - 14 * w, 1180, 104, 110, 20, "#bfeaff")); ojos(c, 882 - 14 * w, 1230, 0.6, t, { boca: "feliz", mira: -0.8 }); c.fillStyle = "#ff5c8a"; p.corazon(c, 790, 1090 + 8 * w, 60); c.fill(); c.restore(); if (t > EPISODIO - 0.2) texto(c, 790, 1390, "HOT & COLD, S1 E4", 44, { color: "#1f1b3d" }); c.save(); c.translate(655, 1830); c.scale(-1, 1); grifo(c, 0, 0, 0.66, t, { boca: "raya", mira: 0.5, cierra: Math.sin(t * 2) > 0.5 ? 1 : 0 }); c.restore(); gente(c, BRU, { x: 310, suelo: 2080 + (g ? 6 * Math.sin(t * 10) : 0), alto: 940, pose: "quieto", cara: t > EPISODIO ? "contento" : "duda", mira: 0.8, miraY: -0.5, giro: 0.02 * w, t, manoD: [600, 1640] }); void 0; c.fillStyle = "rgba(120,205,245,0.75)"; for (let i = 0; i < 8; i++) { const q = (t * 2 + i / 8) % 1, a = -2.9 + i * 0.36; p.circulo(c, 606 + Math.cos(a) * 90 * q, 1640 + Math.sin(a) * 50 * q + 120 * q * q, 10); c.fill(); } pila(c, 800, 1840, 0.76); letrero(c, 540, 870, g ? "next episode?" : "20 min", 110, { fondo: g ? "#ff9ac6" : "#8fe05c", k: p.rebota(p.rango(t, g ? PIE - 0.1 : f.desde, (g ? PIE - 0.1 : f.desde) + 0.2)), ang: -0.03 });
  });
}
