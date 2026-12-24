// «You assume the sharpest jawline wins the room every single time. Wrong.» Su mandíbula corta una copa y revienta globos; en «Wrong» le cae la bola de discoteca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, NORA, SAMIR, brilloMandibula, confeti, copa, cruzError, interiorClub, polvo, sombra } from "../comun.js";
const f3 = voz.frase(3), f4 = voz.frase(4);
export const empieza = "you@3", MAN = f3.en("jawline"), POSES = [f3.en("every"), f3.en("single"), f3.en("time")], MAL = f4.en("wrong"), CORTES = [f3.en("sharpest") + 0.1, MAN + 0.05, MAN + 0.32];
export function pinta(c, t) {
  const golpe = p.rango(t, MAL, MAL + 0.12), tie = p.latido(t, MAL + 0.1, 0.35);
  const z = p.recorrido([[f3.desde, 1], [MAN - 0.2, 1.35], [MAN + 0.5, 1.35], [POSES[0], 1.02], [MAL, 1.02], [f4.hasta + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540 + 20 * tie * Math.sin(t * 80), y: p.mezcla(960, 1060, p.rango(z, 1, 1.35)), zoom: z }, () => {
    interiorClub(c, t, { foco: t < MAL ? 1 : 0, bolaDisco: t < MAL - 0.16, luces: t < MAL ? 1 : 0.35 });
    const corro = [[90, NORA, 1], [260, SAMIR, 1], [830, LOLA, -1], [1000, IRIS, -1]];
    for (const [i, [X, q, m]] of corro.entries()) { const b = Math.abs(Math.sin(t * 8 + i)) * 16; sombra(c, X, 1534, 100); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1530 - (t < MAL ? b : 0), alto: 560, quien: q, pose: t < MAL ? "arriba" : "boca", cara: t < MAL ? "feliz" : "susto", mira: m, t: t + i })); }
    // los globos que revienta con la mandíbula
    CORTES.forEach((T, i) => { const X = [215, 860, 250][i], Y = [1010, 1000, 860][i], ll = p.rango(t, T - 0.7, T); if (t < T && ll > 0) { const gx = p.mezcla(X < 540 ? -120 : 1200, X, p.suaviza(ll)); c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.moveTo(gx, Y + 90); c.quadraticCurveTo(gx + 20, Y + 190, gx - 10, Y + 260); c.stroke(); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, gx, Y, 76, 94), ["#ff5c5c", "#ffc93c", "#4cc9f0"][i]); }); } else if (t < T + 0.3) { e.pieza(c, (g) => p.estrella(g, X, Y, 10, 170 * p.llega(p.rango(t, T, T + 0.2)), 70), "#fff6b8"); confeti(c, X, Y, t, T, { n: 12, fuerza: 500, semilla: "g" + i }); } });
    const cual = POSES.filter((T) => t >= T).length, pose = golpe > 0 ? "cubierto" : cual === 1 ? "saluda" : cual === 2 ? "piensa" : cual === 3 ? "arriba" : "jarras", salto = cual ? p.latido(t, POSES[cual - 1] + 0.1, 0.2) * 40 : 0;
    const corta = CORTES.reduce((s, T, i) => s + (i === 1 ? 1 : -1) * p.latido(t, T, 0.35), 0);
    sombra(c, 540, 1660, 190);
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540 + 60 * corta, suelo: 1655 - salto, alto: 1080, quien: BRUNO, pose, cara: golpe > 0 ? "dolor" : "listo", mira: corta * 2, giro: 0.1 * corta, t }); if (golpe <= 0) brilloMandibula(c, r, t, 1); });
    // la bola de discoteca se descuelga y le cae encima
    if (t > MAL - 0.16) { const cae = p.parte(p.rango(t, MAL - 0.16, MAL + 0.04)), rueda = p.rango(t, MAL + 0.04, MAL + 0.62), bx = 540 + 330 * rueda, y = rueda > 0 ? p.mezcla(830, 1560, rueda * rueda) - 520 * rueda * (1 - rueda) : p.mezcla(266, 830, cae); e.objeto(c, (c) => { e.bola(c, bx, y, 130, "#c9d6f5"); c.save(); c.translate(bx, y); c.rotate(rueda * 5); c.scale(130 / 170, 130 / 170); c.translate(-540, -y); p.circulo(c, 540, y, 170); c.clip(); c.strokeStyle = "rgba(31,27,61,0.45)"; c.lineWidth = 5; for (let i = -4; i < 5; i++) { c.beginPath(); c.ellipse(540, y, Math.abs(i) * 42, 170, 0, 0, Math.PI * 2); c.moveTo(300, y + i * 42); c.lineTo(780, y + i * 42); c.stroke(); } c.restore(); }); polvo(c, 540, 1660, 320, p.rango(t, MAL + 0.04, MAL + 0.8)); polvo(c, 540, 1660, 320, p.rango(t, MAL + 0.04, MAL + 0.8), { dir: -1 }); }
  });
  if (t > MAL + 0.05) cruzError(c, 540, 1290, 520, { escala: p.rebota(p.rango(t, MAL + 0.05, MAL + 0.3)), ang: 0.05 * Math.sin(t * 30) * (1 - p.rango(t, MAL, MAL + 0.5)) });
}
