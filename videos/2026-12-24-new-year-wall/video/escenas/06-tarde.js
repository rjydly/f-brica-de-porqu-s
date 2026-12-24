// «Every year, the new bosses started in March. Too late to march all the way to Spain.» La legión camina sin parar por un camino eterno: pasan primavera, verano, otoño y nieve, y siguen; al general le crece la barba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LEGION, colinas, polvo, romano, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "every@6", MARZO = f.en("march"), TARDE = f.en("late"), CAMINO = f.en("way");
export function pinta(c, t) {
  const v = (t - f.desde) * 420, u = p.rango(t, TARDE - 0.2, f.hasta), m = Math.min(3, Math.floor(u * 4)), w = Math.sin(t * 9), k = p.rebota(p.rango(t, MARZO - 0.06, MARZO + 0.14)), cielos = ["#a5dcff", "#8fd6ff", "#ffb86b", "#c9d6f2"], meses = ["MAR", "JUN", "SEP", "DEC"];
  p.pantalla(c, { x: 540, y: 1060 + 6 * Math.abs(w), zoom: p.recorrido([[f.desde, 1.12], [MARZO, 1.04], [TARDE, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    colinas(c, t, { corre: v, pueblo: 0, cielo: cielos[m] }); if (m === 3) { c.fillStyle = "#f3f9ff"; c.fillRect(-1300, 1390, 3700, 1700); } for (let i = 0; i < 26; i++) { const q = (t * (m === 3 ? 0.4 : 0.55) + i / 26) % 1, X = ((i * 263) % 1300) - 100 - 140 * q; if (m === 0 || m === 1) continue; c.fillStyle = m === 3 ? "#ffffff" : ["#ff7a3d", "#e0442f", "#ffc93c"][i % 3]; if (m === 3) p.circulo(c, X, 400 + 1500 * q, 11); else p.ovalo(c, X, 400 + 1500 * q, 26, 13, t * 3 + i); c.fill(); }
    if (t > MARZO - 0.06) { const n = t < TARDE - 0.2 ? "MAR" : meses[m], T = t < TARDE - 0.2 ? MARZO : TARDE - 0.2 + (m * (f.hasta - TARDE + 0.2)) / 4, kk = t < TARDE - 0.2 ? k : p.rebota(p.rango(t, T, T + 0.16)); e.objeto(c, (c) => { c.save(); c.translate(540, 760); c.rotate(0.03 * w); c.scale(kk, kk); e.caja(c, -170, -120, 340, 240, 24, "#ffffff"); e.caja(c, -170, -120, 340, 80, 24, "#c9303f"); c.restore(); }); texto(c, 540, 800, n, 130, { color: "#1f1b3d", contorno: "#ffffff", k: kk }); }
    LEGION.slice().reverse().forEach((q, i) => { const x = 790 - i * 260, S = 1820 + 20 * (i % 2); sombra(c, x, S + 5, 150); polvo(c, x - 90, S, 120, (t * 2 + i * 0.3) % 1, { dir: -1 }); const r = romano(c, q, { x, suelo: S, alto: 820, pose: "camina", ritmo: 1.1, cara: u > 0.7 ? "dormido" : u > 0.35 ? "triste" : i ? "normal" : "feliz", mira: 1, t: t + i * 0.4 }, { escudo: i > 0, capa: i === 0 ? -1 : 0 }); if (i === 0 && u > 0.05) { const [X, Y] = r.cabeza, R = r.radio; e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - R * 0.5, Y + R * 0.62); g.lineTo(X + R * 0.7, Y + R * 0.62); g.quadraticCurveTo(X + R * 0.4, Y + R * (0.8 + 1.9 * u) + 10 * w, X + R * 0.1, Y + R * (0.9 + 2.1 * u)); g.quadraticCurveTo(X - R * 0.3, Y + R * (0.8 + 1.4 * u), X - R * 0.5, Y + R * 0.62); g.closePath(); }, "#d9952f")); } });
  });
}
