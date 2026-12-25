// «It means, I was listening. And nobody listens.» Samir con una oreja gigante; alrededor, cabezas que hablan todas a la vez.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, SAMIR, TEO, bar, bocadillo, gente, rayos, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "it@10", ESCUCHA = f.en("listening"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const n = t > NADIE - 0.2, w = Math.sin(t * 6), k = p.rebota(p.rango(t, ESCUCHA - 0.35, ESCUCHA));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.02], [ESCUCHA, 1.1], [NADIE, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    if (!n) { rayos(c, t, "#4cbf9f", "#59caab", 1200); sombra(c, 480, 1986, 180); const r = gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 480, suelo: 1980, alto: 920, pose: "jarras", cara: "contento", mira: 0.8, giro: 0.04 * w, t }), [x, y] = r.cabeza; if (k > 0.02) e.objeto(c, (c) => { c.save(); c.translate(x + r.radio * 0.86, y + 10); c.rotate(0.12 + 0.06 * Math.sin(t * 9)); c.scale(k, k); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 90); g.quadraticCurveTo(-30, -40, 20, -150); g.quadraticCurveTo(110, -270, 220, -160); g.quadraticCurveTo(290, -30, 190, 90); g.quadraticCurveTo(140, 220, 60, 200); g.quadraticCurveTo(0, 180, 0, 90); g.closePath(); }, "#eeb083"); c.strokeStyle = "#a8623c"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(60, -90); c.quadraticCurveTo(130, -190, 190, -90); c.quadraticCurveTo(210, 10, 120, 60); c.quadraticCurveTo(70, 90, 100, 130); c.stroke(); c.restore(); }); for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${1 - q})`; c.lineWidth = 14; c.beginPath(); c.arc(1060, y - 20, 60 + 210 * (1 - q), Math.PI * 0.78, Math.PI * 1.22); c.stroke(); } return; }
    bar(c, t, { a: "#e8654f", b: "#df5c47", s: "#a83f30", luces: 0 }); [[LOLA, 190, 0], [TEO, 430, 1], [IRIS, 660, 2], [BRUNO, 890, 3]].forEach(([q, x, i]) => { sombra(c, x, 1966 + (i % 2) * 40, 120); gente(c, q, { x, suelo: 1960 + (i % 2) * 40, alto: 700, pose: i % 2 ? "arriba" : "saluda", cara: Math.sin(t * 13 + i * 2) > 0 ? "grito" : "feliz", mira: i < 2 ? 0.5 : -0.5, giro: 0.06 * Math.sin(t * 8 + i), t: t + i }); }); [[220, 880, "me me me", 0], [790, 830, "so I said", 1], [430, 1030, "blah blah", 2], [860, 1040, "anyway, I", 3]].forEach(([x, y, d, i]) => bocadillo(c, x, y + 8 * Math.sin(t * 7 + i), d, 62, p.rebota(p.rango(t, NADIE - 0.15 + i * 0.12, NADIE + 0.1 + i * 0.12)), { lado: x < 500 ? -1 : 1 }));
  });
}
