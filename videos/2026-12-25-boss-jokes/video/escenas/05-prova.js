// «But scientists tested it. The same bad jokes, to two groups. In one, the guy with the jokes also gave out the money.» Pantalla partida: arriba, chistes y caras de palo; abajo, el mismo chico con el saco: lluvia de billetes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { az, IRIS, LOLA, NORA, TEO, billete, gente, jajas, letrero, rie, saco, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "but@5", IGUAL = f.en("same"), GRUPOS = f.en("groups"), DINERO = f.en("money");
const CHICO = { ...TEO, ropa: "#ffb52e", franja: "#fff" };
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("in") - 0.15, f.en("guy"))), m = t > DINERO - 0.25, w = Math.sin(t * 6), W2 = p.rebota(p.rango(t, f.en("in") - 0.15, f.en("guy")));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.05], [GRUPOS, 1.02], [f.en("in"), 1], [DINERO, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    const Q = (Y, col, s, mon) => { c.save(); c.beginPath(); c.rect(-900, Y, 2900, mon ? 1800 : 590); c.clip(); c.fillStyle = col; c.fillRect(-900, Y, 2900, 1800); c.fillStyle = s; c.fillRect(-900, Y + 500, 2900, 1300); gente(c, CHICO, { x: 210, suelo: Y + 545, alto: 490, pose: "quieto", cara: "contento", mira: 0.7, giro: 0.05 * w, t, manoD: [360, Y + 300 + 16 * w] }); [NORA, IRIS, LOLA].forEach((A, i) => { const x = 560 + i * 185; if (mon && m) rie(c, A, x, Y + 545, 380, t, i); else gente(c, A, { x, suelo: Y + 545, alto: 380, pose: "quieto", cara: "normal", mira: -0.7, giro: 0.012 * Math.sin(t * 3 + i), t }); }); if (mon && u > 0) { saco(c, 210 - 30, Y + 575, 0.62 * W2, t, { cara: 0 }); if (m) { for (let i = 0; i < 12; i++) { const q = (t * 0.55 + az(i)) % 1; billete(c, 330 + az(i + 20) * 700, Y + 130 + 460 * q, 0.62, 3 * Math.sin(t * 3 + i)); } } } c.restore(); }; Q(740, "#cfe0ff", "#a9c0e8", 0); Q(1340, "#ffe08a", "#e8b45c", 1); c.fillStyle = "#1f1b3d"; c.fillRect(-900, 1322, 2900, 22); c.fillRect(-900, 726, 2900, 18); c.fillStyle = "#fff6e0"; c.fillRect(-900, -900, 2900, 1628); if (m) jajas(c, 760, 1600, t, { n: 5, ancho: 560, alto: 220, tam: 70 }); const k1 = p.rebota(p.rango(t, GRUPOS - 0.3, GRUPOS)); if (t > GRUPOS - 0.3) letrero(c, 745, 800, "just jokes", 62, { k: k1, ang: 0.03 }); if (u > 0) letrero(c, 745, 1402, "jokes + money", 62, { fondo: "#8fe05c", k: W2, ang: 0.03 }); void texto;
  });
}
