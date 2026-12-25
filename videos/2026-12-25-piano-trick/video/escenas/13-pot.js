// «You’ve been paying in cookies for years.» Papá mira el bote de galletas vacío; flashback de rayas en la pared; la niña, detrás, con la boca llena de migas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NIN, SAMIR, fondo, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "you've@13", PAGAS = f.en("paying"), ANOS = f.en("years");
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.rango(t, PAGAS - 0.2, ANOS);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PAGAS, 1.02], [ANOS, 1.06], [f.hasta + 0.4, 1.16]])(t) }, () => {
    fondo(c, "#ffc98a", "#ffc07a", 1880, "#c9784c"); c.strokeStyle = "rgba(120,60,30,0.75)"; c.lineWidth = 11; c.lineCap = "round"; const N = Math.floor(40 * k); for (let i = 0; i < N; i++) { const g = Math.floor(i / 5), x = 90 + (g % 4) * 250, y = 1010 + Math.floor(g / 4) * 130, j = i % 5; c.beginPath(); if (j < 4) { c.moveTo(x + j * 36, y); c.lineTo(x + j * 36 + 5, y + 86); } else { c.moveTo(x - 24, y + 72); c.lineTo(x + 134, y + 14); } c.stroke(); } sombra(c, 350, 1996, 190); const r = gente(c, SAMIR, { x: 350, suelo: 1990, alto: 900, pose: "quieto", cara: t > PAGAS ? "susto" : "duda", mira: t > ANOS - 0.2 ? 0 : 0.7, miraY: 0.5, giro: 0.02 * w, t, manoI: [440, 1720], manoD: [590, 1720] }); e.objeto(c, (c) => { e.caja(c, 440, 1560 + 5 * w, 190, 220, 40, "#dff3ff"); e.caja(c, 430, 1540 + 5 * w, 210, 44, 14, "#ff5c5c"); }); c.fillStyle = "#c98a4a"; for (let i = 0; i < 6; i++) { p.circulo(c, 470 + i * 26, 1762 + 5 * w - (i % 2) * 8, 7); c.fill(); } sombra(c, 830, 2030, 130); const q = gente(c, NIN, { x: 830, suelo: 2024, alto: 640, pose: "boca", cara: "contento", mira: -0.6, giro: 0.05 * Math.sin(t * 12), t }); c.fillStyle = "#c98a4a"; for (let i = 0; i < 8; i++) { const z = (t * 1.5 + i / 8) % 1; p.circulo(c, q.boca[0] - 60 + i * 17, q.boca[1] + 20 + 190 * z, 8); c.fill(); } if (t > PAGAS - 0.2) letrero(c, 540, 870, t > ANOS - 0.2 ? "YEARS" : "paid: 1 cookie", t > ANOS - 0.2 ? 150 : 104, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > ANOS - 0.2 ? ANOS - 0.2 : PAGAS - 0.2, (t > ANOS - 0.2 ? ANOS - 0.2 : PAGAS - 0.2) + 0.2)), ang: -0.03 }); void r;
  });
}
