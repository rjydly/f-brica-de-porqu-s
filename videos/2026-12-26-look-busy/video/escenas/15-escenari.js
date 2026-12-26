// «And the spreadsheet? Somebody finally asked what it's for. You're presenting it on Monday. To two hundred people.» La hoja de cálculo, con pajarita, en un escenario enorme; Teo, blanco, delante de doscientas cabezas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, TEU, hoja, sombra, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", ALGU = f.en("somebody"), DILLUNS = f.en("monday"), DOS = f.en("hundred");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [ALGU, 1.06], [DILLUNS, 1.02], [FIN + 0.4, 1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#3b2a66", "#432f74", 1780, "#7a4ab0"); for (const q of [-1, 1]) { e.objeto(c, (c) => e.pieza(c, (g) => { const X = 540 + q * 620; g.beginPath(); g.moveTo(X, 500); g.lineTo(X - q * 260, 500); g.quadraticCurveTo(X - q * (200 + 14 * w), 1200, X - q * 90, 1800); g.lineTo(X, 1800); g.closePath(); }, "#ff4f5c")); c.fillStyle = "rgba(255,240,180,0.18)"; p.poligono(c, [[540 + q * 300, 500], [540 + q * 360, 500], [540 - q * 60 + 260, 1800], [540 - q * 60 - 260, 1800]]); c.fill(); } hoja(c, 640, 1380, 460, 520, t, { boca: t > DOS - 0.3 ? "o" : "risa", cejas: 0.3, lazo: 1, mira: -0.4 }); const m = t > DILLUNS - 0.3; sombra(c, 270, 1856, 130); gente(c, TEU, { x: 270, suelo: 1850, alto: 800, pose: m ? "tiembla" : "piensa", cara: m ? "susto" : "duda", mira: m ? 0 : 0.8, miraY: m ? 0.7 : 0, t }); const N = Math.round(200 * p.rango(t, DILLUNS, DOS + 0.1)); for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const s = p.rango(t, DILLUNS - 0.2 + j * 0.12, DILLUNS + 0.2 + j * 0.12), Y = 2010 + j * 92 + 260 * (1 - s) + 8 * Math.sin(t * 6 + i * 2 + j); if (s > 0) { c.fillStyle = ["#1d1838", "#241d46", "#1a1532"][(i + j) % 3]; p.circulo(c, -20 + i * 136 + (j % 2) * 68, Y, 62); c.fill(); p.ovalo(c, -20 + i * 136 + (j % 2) * 68, Y + 110, 84, 70); c.fill(); } } letrero(c, 540, 850, t > DILLUNS + 0.2 ? N + " people" : m ? "MONDAY" : "what's it for?", 116, { fondo: m ? "#ffd23f" : "#fff", k: m ? 1 : entra(t, ALGU), ang: -0.02 });
  });
}
