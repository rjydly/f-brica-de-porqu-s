// «So you hide. Good idea. But it also has one of the best noses in history.» Nora se esconde en el armario; entra una nariz enorme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, VERD, FOSCA, NO, habitacio, armari, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", AMAGA = f.en("hide"), BONA = f.en("Good"), NAS = f.en("noses");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NAS, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, t, { nit: 1 }); const n = t > f.en("but") - 0.1, tanca = armari(c, 640, 2110, 1.16, t, n ? 0.55 : 0.55 * (1 - p.rango(t, AMAGA, AMAGA + 0.4)) + 0.0001); gente(c, NO, { x: 0, suelo: -44, alto: 660, pose: n ? "tiembla" : t > BONA - 0.1 ? "arriba" : "boca", cara: n ? "susto" : "contento", mira: n ? -0.7 : 0, t }); tanca(); if (n) { const u = p.llega(p.rango(t, f.en("but") - 0.1, f.en("but") + 0.4)), s = 1 + 0.05 * Math.sin(t * 9); c.save(); c.translate(p.mezcla(-800, 0, u), 1720); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-700, -330); g.quadraticCurveTo(160, -360, 330, -170 * s); g.quadraticCurveTo(400, 30, 300, 160); g.lineTo(-700, 200); g.closePath(); }, VERD); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-700, 170); g.lineTo(290, 170); g.quadraticCurveTo(300, 290, 200, 300); g.lineTo(-700, 320); g.closePath(); }, FOSCA); }); c.fillStyle = "#1f1b3d"; p.ovalo(c, 280, -90, 26 * s, 42 * s); c.fill(); p.ovalo(c, 170, -130, 22 * s, 36 * s); c.fill(); c.fillStyle = "#fffaf0"; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-110 + i * 66, 158); c.lineTo(-80 + i * 66, 226); c.lineTo(-50 + i * 66, 158); c.fill(); } c.restore(); for (let i = 0; i < 4; i++) { const q = 1 - ((t * 1.2 + i / 4) % 1); c.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; c.lineWidth = 13; c.lineCap = "round"; const Y = 1540 + i * 54; c.beginPath(); c.moveTo(350 + 200 * q, Y); c.lineTo(420 + 200 * q, Y - 8); c.stroke(); } } letrero(c, 540, 850, t > NAS - 0.3 ? "best NOSES ever" : n ? "but..." : t > BONA - 0.1 ? "GOOD idea" : "so you HIDE", t > NAS - 0.3 ? 108 : n ? 200 : 146, { fondo: t > NAS - 0.3 ? "#ffd23f" : n ? "#fff" : "#8fe05c", k: entra(t, t > NAS - 0.3 ? NAS - 0.25 : n ? f.en("but") : t > BONA - 0.1 ? BONA - 0.05 : AMAGA - 0.15), ang: -0.03 });
  });
}
