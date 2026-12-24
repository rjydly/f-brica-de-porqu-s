// «And you’re out. Now don’t stand up.» Sale resbalando de barriga como una foca, contento, y una foca aplaude; cuando va a levantarse, le cae un STOP.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, HOYO, TEO, corte, gorro, huellas, nieve, polvo, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", LEVANTA = f.en("now"), STOP = f.en("stand");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde, f.desde + 0.7)), l = p.suaviza(p.rango(t, LEVANTA, STOP)) * (1 - p.suaviza(p.rango(t, STOP, STOP + 0.2))), [dx, dy] = tiembla(t, STOP + 0.02, 0.35, 20), X = p.mezcla(900, 560, u), w = Math.sin(t * 13);
  p.pantalla(c, { x: 520 + dx, y: 960 + dy, zoom: p.recorrido([[f.desde, 1.08], [LEVANTA, 1.2], [STOP, 1.14], [f.hasta + 0.3, 1.22]])(t) }, () => {
    corte(c, t, { hoyo: [860, 1240] }); huellas(c, 830, HIELO + 18, 12, 12);
    // la foca, que aplaude
    e.objeto(c, (c) => { c.save(); c.translate(190, HIELO + 8); c.scale(-1, 1); c.rotate(-0.05 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(170, 0); g.quadraticCurveTo(230, -40, 250, -30); g.quadraticCurveTo(200, 10, 90, 0); g.lineTo(-90, 0); g.quadraticCurveTo(-150, -230, -60, -290); g.quadraticCurveTo(40, -320, 40, -210); g.quadraticCurveTo(60, -70, 170, -10); g.closePath(); }, "#7b86ad"); c.fillStyle = "#1f1b3d"; for (const q of [-74, -14]) { p.circulo(c, q, -236, 11); c.fill(); } p.ovalo(c, -46, -204, 16, 11); c.fill(); for (const q of [-1, 1]) { c.save(); c.translate(-60, -120); c.rotate(q * (0.35 + 0.3 * w)); e.pieza(c, (g) => p.ovalo(g, -70, 0, 72, 24), "#6a7499"); c.restore(); } c.restore(); });
    sombra(c, X - 80, HIELO + 12, 280); c.save(); c.translate(X, HIELO - 90 - 150 * l); c.rotate(p.mezcla(-1.45, -0.5, l)); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 0, suelo: 390, alto: 860, quien: TEO, pose: l > 0.05 ? "agachado" : "arriba", ritmo: 0.7, cara: t < LEVANTA ? "contento" : l > 0.4 && t < STOP ? "listo" : t < STOP ? "contento" : "susto", mira: -0.5, t }); gorro(c, r); }); c.restore();
    if (u < 1) polvo(c, X + 260, HIELO, 180, (t * 2.6) % 1, { dir: 1, color: "#ffffff" });
    const s = p.parte(p.rango(t, STOP - 0.16, STOP)); if (s > 0) { c.save(); c.translate(560, p.mezcla(200, 700, s)); c.rotate(0.06 * Math.sin((t - STOP) * 20) * Math.exp(-(t - STOP) * 4)); e.objeto(c, (c) => { const q = Array.from({ length: 8 }, (_, i) => [Math.cos(i * 0.785 + 0.393) * 210, Math.sin(i * 0.785 + 0.393) * 210]); e.pieza(c, (g) => p.poligonoRedondo(g, q, 14), "#ff3b4e"); texto(c, 0, 6, "STOP", 138, { color: "#fff" }); }); c.restore(); }
  });
  nieve(c, t);
}
