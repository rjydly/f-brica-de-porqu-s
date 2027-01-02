// «It's been in the picture your whole life. Your brain just cuts it out.» Tres fotos de toda la vida, las tres con una nariz; el cerebro las recorta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, cervell, nas, sombra, texto, rot, NORA, IRIS, LOLA, ABUELO } from "../comun.js";
const f = voz.frase(4);
export const empieza = "it's@4", VIDA = f.en("life"), CERV = f.en("brain"), TALLA = f.en("cuts");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CERV, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd6c4", "#86cdbb", 2040, "#4fa08a"); const u = p.llega(p.rango(t, CERV - 0.4, CERV)), BA = 330 * (1 - u), F = [[215, "#ffd9e6"], [540, "#a9e2ff"], [865, "#ffe2a8"]]; F.forEach(([X, col], i) => { const k = entra(t, f.desde - 0.16 + i * 0.2), a = [-0.06, 0.03, 0.07][i] + 0.015 * Math.sin(t * 2 + i), T = TALLA - 0.1 + i * 0.13, off = t > T; c.save(); c.translate(X, 1260 + BA + (i % 2) * 40); c.rotate(a); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -150, -210, 300, 430, 14, "#ffffff")); c.save(); c.beginPath(); c.rect(-126, -186, 252, 300); c.clip(); c.fillStyle = col; c.fillRect(-126, -186, 252, 300);
      if (i === 0) { gente(c, { ...IRIS, pelo: "corto" }, { x: 26, suelo: 130, alto: 230, pose: "arriba", cara: "contento", t }); e.objeto(c, (c) => { e.caja(c, -110, 40, 110, 70, 12, "#ff9ec2"); e.caja(c, -62, 0, 12, 44, 4, "#ffd23f"); }); } else if (i === 1) { c.fillStyle = "#ffe2a8"; c.fillRect(-126, 60, 252, 80); c.fillStyle = "#4c8dff"; c.fillRect(-126, 0, 252, 62); c.fillStyle = "#ffd23f"; p.circulo(c, 70, -120, 34); c.fill(); gente(c, LOLA, { x: 40, suelo: 112, alto: 200, pose: "saluda", cara: "feliz", t }); } else { gente(c, ABUELO, { x: -46, suelo: 120, alto: 230, pose: "quieto", cara: "contento", t }); gente(c, NORA, { x: 60, suelo: 124, alto: 220, pose: "quieto", cara: "contento", t: t + 1 }); } c.restore(); texto(c, 0, 168, ["age 5", "summer", "grandpa"][i], 50);
      c.restore(); if (k > 0) { const z = p.rango(t, T, T + 0.7); if (z < 1) nas(c, X - 84 - 50 * z, 1400 + BA + (i % 2) * 40 + 900 * z * z, 0.95 * k, { ang: -3 * z }); } });
    if (u > 0) { const o = t > TALLA - 0.15 ? Math.abs(Math.sin(t * 13)) : 0.6; sombra(c, 540, 2070, 190); cervell(c, 540, 2060 + 620 * (1 - u), 0.96, t, { boca: "feliz", cejas: 0.5, mira: t > TALLA ? Math.sin(t * 7) : 0, miraY: -0.7, mD: [230, -400], mI: [-210, -120] }); c.save(); c.translate(540 + 0.96 * 236, 2060 + 620 * (1 - u) - 0.96 * 410); c.rotate(-0.35); e.objeto(c, (c) => { for (const q of [-1, 1]) { c.save(); c.rotate(q * (0.1 + 0.24 * o)); e.pieza(c, (g) => p.poligonoRedondo(g, [[-12, 20], [0, -230], [16, 20]], 6), "#dfe6ff"); c.restore(); } for (const q of [-1, 1]) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 40; p.circulo(c, q * 40, 62, 32); c.stroke(); c.strokeStyle = "#7a5cff"; c.lineWidth = 22; p.circulo(c, q * 40, 62, 32); c.stroke(); } }); c.restore(); }
    rot(c, t, [[f.desde + 0.1, "your WHOLE life"], [TALLA - 0.15, "SNIP SNIP", "#ff3b4e", "#fff"]], { y: 850 });
  });
}
