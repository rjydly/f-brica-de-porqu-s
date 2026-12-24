// «Send this to the friend who always says, I know a shortcut.» Bruno, mapa en mano, señala orgulloso un cartel de SHORTCUT, da un paso... y se hunde hasta la cintura sin dejar de señalar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, aro, charco, chof, playa, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIGO = f.en("friend"), DICE = f.en("know"), ATAJO = f.en("shortcut");
export function pinta(c, t) {
  const u = p.rango(t, f.desde - 0.2, DICE), x = p.mezcla(120, 620, u), cae = p.rango(t, ATAJO + 0.05, ATAJO + 0.28), w = Math.sin(t * 8), [a, b] = tiembla(t, ATAJO + 0.2, 0.35, 24), anda = u < 1;
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.1], [DICE, 1.02], [ATAJO, 1.1], [f.hasta + 0.6, 1.2]])(t) }, () => {
    playa(c, t); e.objeto(c, (c) => { c.save(); c.translate(860, 1560); c.rotate(0.04 * w); e.caja(c, -18, -480, 36, 520, 10, "#8a5a34"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-240, -560], [130, -560], [210, -480], [130, -400], [-240, -400]], 14), "#ffd23c"); texto(c, -40, -476, "SHORTCUT", 70, { color: "#1f1b3d" }); c.restore(); }); const X = p.mezcla(-260, 200, u); sombra(c, X, 1840, 130); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1836, alto: 780, quien: IRIS, pose: anda ? "camina" : "quieto", cara: cae > 0 ? "susto" : "duda", mira: 1, giro: 0.03 * w, t }));
    charco(c, 640, 1800, 300, t, (c) => e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1830 + 420 * cae * cae, alto: 860, quien: BRUNO, pose: anda ? "camina" : "quieto", cara: cae > 0.6 ? "listo" : "contento", mira: 1, giro: 0.04 * w, t, ...(anda ? {} : { manoD: [x + 210, 1330 + 420 * cae * cae * 0.8] }), manoI: [x - 70, 1500 + 420 * cae * cae] }), [m, n] = r.manoI; c.save(); c.translate(m, n - 30); c.rotate(-0.15); e.caja(c, -80, -56, 150, 112, 8, "#fffdf2"); c.strokeStyle = "#ff5c5c"; c.lineWidth = 8; c.beginPath(); c.moveTo(-60, 30); c.quadraticCurveTo(-20, -40, 10, 10); c.lineTo(50, -30); c.stroke(); c.restore(); }), { burbujas: cae > 0 ? 1 : 0 }); if (cae > 0.4) aro(c, x, 1800, 180, t); chof(c, x, 1780, 380, p.rango(t, ATAJO + 0.15, ATAJO + 0.9));
  });
}
