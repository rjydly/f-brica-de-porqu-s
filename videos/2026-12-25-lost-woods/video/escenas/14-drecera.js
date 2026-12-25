// «Send this to the friend who says, trust me, I know a shortcut.» Teo, segurísimo, señala un sendero; detrás, Nora y Samir, llenos de hojas; el cartel dice «6 h».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, TEO, bocadillo, bosque, gente, ojos, sombra, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", CONFIA = f.en("trust"), ATAJO = f.en("shortcut");
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.rebota(p.rango(t, CONFIA - 0.2, CONFIA));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.03], [CONFIA, 1.07], [ATAJO, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    bosque(c, t); e.objeto(c, (c) => { e.caja(c, 936, 1400, 40, 520, 8, "#8a5a34"); e.pieza(c, (g) => p.poligono(g, [[830, 1380], [1020, 1380], [1070, 1450], [1020, 1520], [830, 1520]]), "#e8c48a"); }); texto(c, 935, 1452, "6 h", 92, { color: "#1f1b3d", k: t > ATAJO - 0.2 ? 1 + 0.15 * Math.sin(t * 9) : 1 }); for (const [Q, x, i] of [[NORA, 165, 0], [SAMIR, 400, 1]]) { sombra(c, x, 1906, 140); const r = gente(c, Q, { x, suelo: 1900, alto: 760, pose: i ? "jarras" : "quieto", cara: t > ATAJO - 0.2 ? "enfado" : "triste", mira: 0.8, giro: 0.03 * Math.sin(t * 4 + i), t }), [a, b] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const [q, z, s] of [[-0.6, -0.8, 0.5], [0.2, -1.05, -0.4], [0.75, -0.6, 1], [-0.9, -0.1, 1.8]]) { c.save(); c.translate(a + q * R, b + z * R); c.rotate(s + 0.1 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-36, 0); g.quadraticCurveTo(0, -26, 36, 0); g.quadraticCurveTo(0, 26, -36, 0); g.closePath(); }, i ? "#6fb84c" : "#e8843c"); c.restore(); } }); } sombra(c, 690, 2010, 170); gente(c, TEO, { x: 690, suelo: 2005, alto: 860, pose: "senala", cara: "contento", mira: 0.8, giro: 0.04 * w, t, manoD: [890, 1590 + 8 * w] }); if (k > 0) bocadillo(c, 540, 870, "trust me", 116, k, { ang: -0.03, lado: 1 }); void ojos;
  });
}
