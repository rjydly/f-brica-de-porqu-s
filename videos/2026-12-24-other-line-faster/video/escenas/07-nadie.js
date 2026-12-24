// «Nobody goes home and says, guess what, I queued really well today.» Nora lo cuenta subida a la silla como una final; en la mesa, tres caras de palo y una que cae en el plato.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, NORA, confeti, copa, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "nobody@7", CUENTA = f.en("guess"), GRANDE = f.en("queued"), PLOF = f.en("today") + 0.05;
export function pinta(c, t) {
  const b = t > CUENTA ? 30 * Math.abs(Math.sin(t * 7)) : 0, n = t < CUENTA ? 0 : t < GRANDE ? 1 : 2 + (Math.floor((t - GRANDE) * 3.2) % 3);
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.12], [CUENTA, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#8fd6c8"; c.fillRect(-500, -400, 2100, 2800); c.fillStyle = "#a3e0d3"; for (let i = 0; i < 9; i++) c.fillRect(i * 170 - 200, -400, 85, 1900); c.fillStyle = "#b5754a"; c.fillRect(-500, 1500, 2100, 1000);
    e.objeto(c, (c) => { e.caja(c, 60, 640, 230, 280, 14, "#8a5a44"); c.fillStyle = "#ffe3b0"; c.fillRect(84, 664, 182, 232); }); copa(c, 175, 880, 0.72); const lamp = 0.1 * Math.sin(t * 2.4); c.save(); c.translate(860, 420); c.rotate(lamp); c.strokeStyle = e.color.contorno; c.lineWidth = 9; c.beginPath(); c.moveTo(0, -400); c.lineTo(0, 200); c.stroke(); e.pieza(c, (g) => p.poligonoRedondo(g, [[-46, 190], [46, 190], [120, 300], [-120, 300]], 18), "#ffc93c"); c.restore();
    e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 1560 - b, alto: 860, quien: NORA, pose: ["quieto", "senala", "corre", "arriba", "saluda"][n], cara: n ? (n === 2 ? "enfado" : "contento") : "listo", mira: n === 2 ? 1 : 0, giro: n > 1 ? 0.1 * Math.sin(t * 8) : 0, habla: t > CUENTA, t, ritmo: 1.6 }));
    if (t > GRANDE) confeti(c, 540, 1200, t, GRANDE, { n: 26, fuerza: 900 });
    // la mesa y el público
    const plof = p.parte(p.rango(t, PLOF - 0.12, PLOF + 0.06)); [[170, ABUELO], [540, IRIS], [910, BRUNO]].forEach(([x, q], i) => { const cae = i === 2 ? plof : 0; e.objeto(c, (c) => p.persona(c, e, { x: x - (cae ? 30 * cae : 0), suelo: 2150 + 90 * cae, alto: 860, quien: q, pose: "quieto", cara: cae > 0.3 ? "dormido" : i === 0 ? "dormido" : "enfado", mira: i === 1 ? (Math.sin(t * 2) > 0 ? 0.8 : -0.8) : 0, giro: cae * -0.5 + (i === 0 ? 0.1 * Math.sin(t * 2.2) : 0), t: t + i })); });
    e.objeto(c, (c) => e.caja(c, -100, 1770, 1280, 700, 30, "#ffffff")); for (const [i, x] of [200, 560, 900].entries()) e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, x, 1830 - 22 * p.latido(t, PLOF + 0.08, 0.2), 130, 34), "#e8eeff"); if (i < 2) e.pieza(c, (g) => p.ovalo(g, x, 1816, 78, 22), "#63c132", { grosor: 6 }); });
    if (t > PLOF) for (let i = 0; i < 9; i++) { const u = p.rango(t, PLOF, PLOF + 0.55), a = -Math.PI * ((i + 0.5) / 9); if (u < 1) { e.bola(c, 860 + Math.cos(a) * 260 * u, 1800 + Math.sin(a) * 330 * u + 330 * u * u, 18, "#63c132", { grosor: 5 }); } }
  });
}
