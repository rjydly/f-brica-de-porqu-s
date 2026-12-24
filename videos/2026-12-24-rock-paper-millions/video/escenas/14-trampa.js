// «It sees your hand move, and answers in a millisecond. That’s not luck. That’s cheating.» A cámara superlenta: el dedo se mueve un milímetro, el ojo lo ve con un rayo y el robot ya ha cambiado; 1 ms; sello rojo de CHEATING.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { mano, robot, sello, texto, estallido, tiembla } from "../comun.js";
const f = voz.frase(14);
export const empieza = "it@14", MUEVE = f.en("move"), RESPONDE = f.en("answers"), MS = f.en("millisecond"), TRAMPA = f.en("cheating");
export function pinta(c, t) {
  const w = Math.sin(t * 5), ya = t > RESPONDE, tj = t > MS - 0.1, ray = p.rango(t, MUEVE - 0.35, MUEVE - 0.1), k = p.rebota(p.rango(t, MS - 0.05, MS + 0.2)), s = p.llega(p.rango(t, TRAMPA - 0.12, TRAMPA + 0.02)), [a, b] = tiembla(t, TRAMPA + 0.02, 0.35, 30), L = t > f.en("that's") - 0.1;
  p.pantalla(c, { x: p.recorrido([[f.desde, 420], [MUEVE, 400], [RESPONDE + 0.1, 680], [MS, 560], [f.hasta + 0.5, 540]])(t) + a, y: 1050 + b, zoom: p.recorrido([[f.desde, 1.16], [MUEVE, 1.34], [RESPONDE + 0.1, 1.26], [MS + 0.2, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    c.fillStyle = "#231f4f"; c.fillRect(-900, -900, 2900, 3900); c.strokeStyle = "rgba(76,201,240,0.22)"; c.lineWidth = 5; for (let i = 0; i < 26; i++) { const x = -900 + ((i * 120 + t * 30) % 3000); c.beginPath(); c.moveTo(x, -900); c.lineTo(x, 3000); c.moveTo(-900, -900 + i * 150); c.lineTo(2000, -900 + i * 150); c.stroke(); }
    if (ray > 0 && !L) { c.save(); c.globalAlpha = 0.5 + 0.2 * Math.sin(t * 12); c.fillStyle = "#ff5c6e"; p.poligono(c, [[790, 1640], [p.mezcla(790, 250, ray), p.mezcla(1640, 960, ray)], [p.mezcla(790, 250, ray), p.mezcla(1640, 1330, ray)]]); c.fill(); c.restore(); }
    mano(c, 270, 1250 + 12 * w, 1.1, t, tj ? "tijera" : "piedra", { ang: 0.06 * w + (L ? -0.16 : 0), manga: "#ff7a3d", corta: tj ? 0.2 : 0, cara: L ? "mal" : tj ? "o" : "feliz", mira: 1 }); if (t > MUEVE - 0.15 && !tj) { c.save(); c.translate(200, 1080); c.rotate(-0.25 * p.rango(t, MUEVE - 0.1, MS)); e.objeto(c, (c) => e.caja(c, -30, -70 - 60 * p.rango(t, MUEVE - 0.1, MS), 60, 160, 30, "#ffd2b0")); c.restore(); c.strokeStyle = "#ffd23c"; c.lineWidth = 11; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(200, 1000, 110 + i * 34 + 8 * w, -2.4, -0.8); c.stroke(); } }
    robot(c, 790, 1250 - 16 * Math.abs(w), 1.18, t, "piedra", { mira: -0.9, miraY: -0.4, luz: ray > 0 && !L ? 1 : 0 }); if (!ya) { c.save(); c.globalAlpha = 0.5 * (0.5 + 0.5 * Math.sin(t * 14)); c.restore(); } else estallido(c, 790, 1160, 420, p.rango(t, RESPONDE, RESPONDE + 0.2), "#4cc9f0");
    if (t > MS - 0.05) { e.objeto(c, (c) => { c.save(); c.translate(540, 760); c.scale(k, k); e.bola(c, 0, 0, 150, "#ffffff"); e.caja(c, -24, -196, 48, 50, 10, "#565c86"); c.restore(); }); texto(c, 540, 764, "1 ms", 100, { color: "#ff3b4e", contorno: "#ffffff", k }); } if (s > 0) sello(c, 540, 1240, 0.92 * (1 + 0.8 * (1 - s)), "CHEATING", "#e0263a", Math.min(1, s * 1.2));
  });
}
