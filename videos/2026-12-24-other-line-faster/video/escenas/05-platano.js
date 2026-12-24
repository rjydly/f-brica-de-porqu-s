// «So most days, somebody beats you. And you get to watch.» El abuelo, con un solo plátano, esprinta y rompe la cinta de meta; Nora lo ve pasar con la boca abierta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, GENTE, NORA, baila, carro, confeti, estantes, platano, polvo, rayas, sombra, suelo } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", META = f.en("beats"), MIRA = f.en("and");
export function pinta(c, t) {
  const x = p.recorrido([[f.desde, -100], [META, 2000], [META + 0.45, 2260], [f.hasta + 0.5, 2300]])(t), cam = t < MIRA ? p.recorrido([[f.desde, 40], [META, 1900], [META + 0.4, 2060], [MIRA, 2080]])(t) : 900, cor = t < META + 0.35;
  if (t < MIRA) { c.save(); p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.1], [META, 1.02], [MIRA, 1.16]])(t) }, () => {
    estantes(c, { x: cam * 0.8 }); suelo(c); c.save(); c.translate(540 - cam, 0);
    const d = p.rango(t, META, META + 0.6); for (const s of [-1, 1]) e.caja(c, 2020 + s * 10, 760, 26, 900, 8, "#ffffff"); e.objeto(c, (c) => { e.caja(c, 1800, 700, 470, 120, 20, "#23233f"); c.fillStyle = "#fff"; c.font = e.letra("fuerte", 84); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("FINISH", 2035, 764); });
    if (d < 1) for (const s of [-1, 1]) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); if (t < META) { c.moveTo(1990, 1330); c.lineTo(2080, 1330); } else { c.moveTo(2060 + 240 * d, 1300 + s * 40); c.quadraticCurveTo(2060 - 60, 1300 + s * (120 + 120 * d), 1960 - 140 * d, 1330 + s * (180 * d + 30)); } c.stroke(); }
    for (let i = 0; i < 5; i++) { const X = 420 + i * 330; e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1540, alto: 640, quien: GENTE[i], pose: x > X - 100 ? "cae" : "quieto", cara: x > X - 100 ? "susto" : "normal", mira: x > X ? 1 : -1, t: t + i })); }
    sombra(c, x, 1706, 170); const y = 1700 - (cor ? 0 : 46 * Math.abs(Math.sin(t * 9))); const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x, suelo: y, alto: 900, quien: ABUELO, pose: cor ? "corre" : "arriba", cara: cor ? "enfado" : "contento", mira: 1, giro: cor ? 0.16 : 0.08 * Math.sin(t * 9), t, ritmo: 1.7 }))); platano(c, r.manoD[0] + 10, r.manoD[1] - 40, 1.1, cor ? -0.4 : 0.4 * Math.sin(t * 9)); if (cor) polvo(c, x - 130, 1700, 210, (t * 2.6) % 1, { dir: -1 });
    confeti(c, 2030, 1500, t, META, { n: 70, fuerza: 1500 }); c.restore(); }); if (t < META) rayas(c, t, { dir: -1, n: 12 }); c.restore(); return; }
  // Nora mira cómo se va, girando la cabeza muy despacio
  const u = p.rango(t, MIRA, f.hasta + 0.4); p.pantalla(c, { x: 540, y: 1060, zoom: 1.08 + 0.16 * u }, () => { estantes(c, { x: 300 }); suelo(c); const ax = 1240 - 1700 * u; e.objeto(c, (c) => baila(c, t, { x: ax, suelo: 1540, alto: 700, quien: ABUELO })); platano(c, ax + 90, 860 - 30 * Math.abs(Math.sin(t * 9)), 1, 0.5 * Math.sin(t * 9)); confeti(c, ax, 1200, t, MIRA + 0.1, { n: 26, fuerza: 700, semilla: "w" }); carro(c, 800, 1880, 1.3, { t: 0 }); e.objeto(c, (c) => p.persona(c, e, { x: 500, suelo: 1960, alto: 1080, quien: NORA, pose: "quieto", cara: u < 0.6 ? "susto" : "enfado", mira: p.mezcla(1, -1, u), miraY: -0.2, giro: p.mezcla(0.05, -0.05, u), t, manoD: [630, 1560] })); });
}
